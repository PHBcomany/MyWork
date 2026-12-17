using System;
using System.Collections.Generic;
using UnityEngine;

namespace Dungeons
{
    public enum View { Chars, Home, City, Dungeon }

    public class Interactable
    {
        public Vector3 Pos;
        public float Radius = 2.2f;
        public string Label;
        public Action Act;
    }

    /// <summary>Owns the save, the current world and switching between screens.</summary>
    public class Game : MonoBehaviour
    {
        public static Game I;

        public SaveData Save = new SaveData();
        public Hero Hero => Save.cur >= 0 && Save.cur < Save.heroes.Count ? Save.heroes[Save.cur] : null;

        public View View { get; private set; } = View.Chars;
        public Transform World { get; private set; }
        public Player Player { get; private set; }
        public CameraRig Cam { get; private set; }
        public Hud Hud { get; private set; }
        public DungeonWorld Dungeon { get; private set; }
        public readonly List<Interactable> Interactables = new List<Interactable>();
        public readonly List<Mob> Mobs = new List<Mob>();
        public Light Sun { get; private set; }

        const string SaveKey = "dungeons.save.v1";

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.AfterSceneLoad)]
        static void Boot()
        {
            if (I != null) return;
            var go = new GameObject("Game");
            DontDestroyOnLoad(go);
            go.AddComponent<Game>();
        }

        void Awake()
        {
            I = this;
            Application.targetFrameRate = 60;
            QualitySettings.vSyncCount = 0;
            Screen.sleepTimeout = SleepTimeout.NeverSleep;
            Load();

            // camera
            var cam = Camera.main;
            if (cam == null)
            {
                var cgo = new GameObject("Main Camera") { tag = "MainCamera" };
                cam = cgo.AddComponent<Camera>();
                cgo.AddComponent<AudioListener>();
            }
            DontDestroyOnLoad(cam.gameObject);
            cam.nearClipPlane = 0.1f;
            cam.farClipPlane = 220f;
            cam.fieldOfView = 55f;
            Cam = cam.gameObject.GetComponent<CameraRig>();
            if (Cam == null) Cam = cam.gameObject.AddComponent<CameraRig>();

            // sun
            var sgo = new GameObject("Sun");
            DontDestroyOnLoad(sgo);
            Sun = sgo.AddComponent<Light>();
            Sun.type = LightType.Directional;
            Sun.transform.rotation = Quaternion.Euler(50, -35, 0);

            Hud = gameObject.AddComponent<Hud>();
            Sfx.Init(gameObject);
            ApplySettings();
            Go(View.Chars);
        }

        public void ApplySettings()
        {
            Sun.shadows = Save.shadows ? LightShadows.Soft : LightShadows.None;
            QualitySettings.shadowDistance = Application.isMobilePlatform ? 30 : 55;
            QualitySettings.shadowResolution = Application.isMobilePlatform ? ShadowResolution.Medium : ShadowResolution.High;
            AudioListener.volume = Save.volume;
        }

        // ---------- save ----------
        public void Load()
        {
            var json = PlayerPrefs.GetString(SaveKey, "");
            if (!string.IsNullOrEmpty(json))
            {
                try { Save = JsonUtility.FromJson<SaveData>(json) ?? new SaveData(); }
                catch (Exception e) { Debug.LogWarning("Save corrupt: " + e.Message); Save = new SaveData(); }
            }
        }

        public void Persist()
        {
            if (Player != null && Hero != null) { Hero.hp = Player.Hp; Hero.mp = Player.Mp; }
            PlayerPrefs.SetString(SaveKey, JsonUtility.ToJson(Save));
            PlayerPrefs.Save();
        }

        void OnApplicationPause(bool paused) { if (paused) Persist(); }
        void OnApplicationQuit() { Persist(); }

        // ---------- views ----------
        public void Go(View v, int floor = 1)
        {
            Persist();
            if (World != null) Destroy(World.gameObject);
            Interactables.Clear();
            Mobs.Clear();
            Player = null;
            Dungeon = null;
            Hud.CloseModal();
            World = new GameObject("World").transform;
            View = v;

            switch (v)
            {
                case View.Chars:
                    CharsStage.Build(World);
                    break;
                case View.Home:
                    HomeWorld.Build(World);
                    break;
                case View.City:
                    CityWorld.Build(World);
                    break;
                case View.Dungeon:
                    Dungeon = World.gameObject.AddComponent<DungeonWorld>();
                    Dungeon.Build(floor);
                    break;
            }
            Persist();
        }

        public Player SpawnPlayer(Vector3 pos, float yaw)
        {
            var h = Hero;
            var go = new GameObject("Player");
            go.transform.SetParent(World, false);
            go.transform.position = pos;
            go.transform.rotation = Quaternion.Euler(0, yaw, 0);
            Player = go.AddComponent<Player>();
            Player.Init(h);
            Cam.Follow(go.transform, yaw);
            return Player;
        }

        public void SetAtmosphere(Color sky, Color fog, float fogDensity, Color ambSky, Color ambEquator, Color ambGround, Color sun, float sunI)
        {
            var cam = Camera.main;
            cam.clearFlags = CameraClearFlags.SolidColor;
            cam.backgroundColor = sky;
            RenderSettings.fog = fogDensity > 0;
            RenderSettings.fogMode = FogMode.ExponentialSquared;
            RenderSettings.fogColor = fog;
            RenderSettings.fogDensity = fogDensity;
            RenderSettings.ambientMode = UnityEngine.Rendering.AmbientMode.Trilight;
            RenderSettings.ambientSkyColor = ambSky;
            RenderSettings.ambientEquatorColor = ambEquator;
            RenderSettings.ambientGroundColor = ambGround;
            Sun.color = sun;
            Sun.intensity = sunI;
            Sun.enabled = sunI > 0.01f;
        }

        public Interactable AddInteract(Vector3 pos, string label, Action act, float radius = 2.2f)
        {
            var it = new Interactable { Pos = pos, Label = label, Act = act, Radius = radius };
            Interactables.Add(it);
            return it;
        }

        public Interactable Nearest(Vector3 p)
        {
            Interactable best = null;
            float bd = float.MaxValue;
            foreach (var it in Interactables)
            {
                float d = Vector2.Distance(new Vector2(p.x, p.z), new Vector2(it.Pos.x, it.Pos.z));
                if (d < it.Radius && d < bd) { bd = d; best = it; }
            }
            return best;
        }

        // ---------- progression ----------
        public void AddXp(int xp)
        {
            var h = Hero;
            if (h == null) return;
            h.xp += xp;
            while (h.xp >= Data.XpToNext(h.lv))
            {
                h.xp -= Data.XpToNext(h.lv);
                h.lv++;
                if (Player != null) { Player.Hp = h.MaxHp; Player.Mp = h.MaxMp; }
                Hud.Toast("Новый уровень: " + h.lv + "!", new Color(1f, 0.85f, 0.3f));
                Sfx.Play("level");
            }
        }

        public void AddGold(int g)
        {
            if (Hero == null) return;
            Hero.gold += g;
        }

        public void OnPlayerDied()
        {
            var h = Hero;
            h.deaths++;
            int lost = h.gold / 10;
            h.gold -= lost;
            Hud.Modal("Вы пали", "Герой очнулся у городского портала.\nПотеряно золота: " + lost + ".",
                new[] { new Hud.Btn("В город", () => { if (Player != null) Player.Hp = h.MaxHp * 0.5f; Go(View.City); }) });
        }

        /// <summary>Dungeon choice: every unlocked set of ten floors starts at its first floor.</summary>
        public void OpenDungeonGate()
        {
            var h = Hero;
            var btns = new List<Hud.Btn>();
            int maxBlock = (h.floorMax - 1) / 10;
            for (int b = 0; b <= maxBlock && b < 16; b++)
            {
                int f = b * 10 + 1;
                var bio = Data.Biome(f);
                int ff = f;
                btns.Add(new Hud.Btn(bio.Name + "  (этаж " + f + ")", () => Go(View.Dungeon, ff)));
            }
            if (h.floorMax % 10 != 1 && h.floorMax > 1)
            {
                int f = h.floorMax;
                btns.Insert(0, new Hud.Btn("Продолжить: этаж " + f + " — " + Data.Biome(f).Name, () => Go(View.Dungeon, f)));
            }
            btns.Add(new Hud.Btn("Отмена", null, true));
            Hud.Modal("Портал подземелий", "Куда отправиться?\nКаждые 10 этажей новое подземелье, на 10-м этаже ждёт босс.", btns.ToArray());
        }
    }
}
