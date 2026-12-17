using System.Collections.Generic;
using UnityEngine;

namespace Dungeons
{
    /// <summary>One procedurally generated dungeon floor on a 2-unit grid.</summary>
    public class DungeonWorld : MonoBehaviour
    {
        public const int N = 44;
        public const float CS = 2f;
        public const float WallH = 3.4f;

        public int Floor;
        public BiomeDef Biome;
        public bool BossFloor;
        bool[,] open;
        readonly List<RectInt> rooms = new List<RectInt>();
        Interactable exit;
        GameObject exitVeil;
        bool cleared;

        public Vector3 CellPos(int x, int z) => new Vector3((x - N / 2) * CS + CS / 2, 0, (z - N / 2) * CS + CS / 2);
        Vector2Int Cell(Vector3 p) => new Vector2Int(Mathf.FloorToInt(p.x / CS) + N / 2, Mathf.FloorToInt(p.z / CS) + N / 2);

        public bool IsOpen(int x, int z) => x >= 0 && z >= 0 && x < N && z < N && open[x, z];

        public bool Walkable(Vector3 p, float r)
        {
            for (int i = 0; i < 4; i++)
            {
                var q = p + new Vector3((i & 1) == 0 ? -r : r, 0, (i & 2) == 0 ? -r : r);
                var c = Cell(q);
                if (!IsOpen(c.x, c.y)) return false;
            }
            return true;
        }

        public bool Visible(Vector3 a, Vector3 b)
        {
            return !Physics.Linecast(a + Vector3.up * 1.2f, b + Vector3.up * 1.2f, Physics.DefaultRaycastLayers, QueryTriggerInteraction.Ignore);
        }

        public void Build(int floor)
        {
            Floor = Mathf.Max(1, floor);
            Biome = Data.Biome(Floor);
            BossFloor = Floor % 10 == 0;
            var g = Game.I;
            var h = g.Hero;
            if (Floor > h.floorMax) h.floorMax = Floor;
            Random.InitState(Floor * 7919 + System.Environment.TickCount % 100000);

            var fog = Vox.C(Biome.Fog);
            var hemi = (Color)Vox.C(Biome.Hemi);
            g.SetAtmosphere(fog, fog, 0.035f, hemi * 0.55f, hemi * 0.3f, hemi * 0.12f, hemi, 0.35f);
            g.Sun.transform.rotation = Quaternion.Euler(65, 30, 0);

            Generate();
            BuildMeshes();
            Populate();
            g.Hud.Toast(Biome.Name + " · этаж " + Floor, new Color(1f, 0.85f, 0.55f));
            if (Floor % 10 == 1) g.Hud.Toast("Совет: " + Biome.Tip, new Color(0.8f, 0.8f, 0.9f));
        }

        void Generate()
        {
            open = new bool[N, N];
            rooms.Clear();
            int target = Random.Range(7, 10);
            for (int attempt = 0; attempt < 200 && rooms.Count < target; attempt++)
            {
                int w = Random.Range(5, 9), d = Random.Range(5, 9);
                bool last = rooms.Count == target - 1;
                if (BossFloor && last) { w = 11; d = 11; }
                var r = new RectInt(Random.Range(2, N - w - 2), Random.Range(2, N - d - 2), w, d);
                bool ok = true;
                foreach (var o in rooms)
                    if (r.xMin - 2 < o.xMax && r.xMax + 2 > o.xMin && r.yMin - 2 < o.yMax && r.yMax + 2 > o.yMin) { ok = false; break; }
                if (ok) rooms.Add(r);
            }
            // order rooms into a chain by nearest neighbour so corridors stay short
            var chain = new List<RectInt> { rooms[0] };
            var rest = new List<RectInt>(rooms);
            rest.RemoveAt(0);
            while (rest.Count > 0)
            {
                var c = chain[chain.Count - 1].center;
                int bi = 0;
                float bd = float.MaxValue;
                for (int i = 0; i < rest.Count; i++)
                {
                    float d = (rest[i].center - c).sqrMagnitude;
                    if (d < bd) { bd = d; bi = i; }
                }
                chain.Add(rest[bi]);
                rest.RemoveAt(bi);
            }
            if (BossFloor)
            {
                // keep the big room at the end
                int big = chain.FindIndex(r => r.width == 11);
                if (big >= 0) { var r = chain[big]; chain.RemoveAt(big); chain.Add(r); }
            }
            rooms.Clear();
            rooms.AddRange(chain);

            foreach (var r in rooms)
                for (int x = r.xMin; x < r.xMax; x++)
                    for (int z = r.yMin; z < r.yMax; z++)
                        open[x, z] = true;
            for (int i = 1; i < rooms.Count; i++)
            {
                var a = Vector2Int.RoundToInt(rooms[i - 1].center);
                var b = Vector2Int.RoundToInt(rooms[i].center);
                bool hFirst = Random.value < 0.5f;
                var corner = hFirst ? new Vector2Int(b.x, a.y) : new Vector2Int(a.x, b.y);
                Carve(a, corner);
                Carve(corner, b);
            }
            // a few loops
            for (int i = 0; i < 2 && rooms.Count > 4; i++)
            {
                int k = Random.Range(0, rooms.Count - 3);
                Carve(Vector2Int.RoundToInt(rooms[k].center), Vector2Int.RoundToInt(rooms[k + 2].center));
            }
        }

        void Carve(Vector2Int a, Vector2Int b)
        {
            var p = a;
            int guard = 0;
            while (p != b && guard++ < 400)
            {
                for (int dx = 0; dx < 2; dx++)
                    for (int dz = 0; dz < 2; dz++)
                    {
                        int x = Mathf.Clamp(p.x + dx, 1, N - 2), z = Mathf.Clamp(p.y + dz, 1, N - 2);
                        open[x, z] = true;
                    }
                if (p.x != b.x) p.x += p.x < b.x ? 1 : -1;
                else p.y += p.y < b.y ? 1 : -1;
            }
        }

        void BuildMeshes()
        {
            var fb = new VoxBuilder();
            var wb = new VoxBuilder();
            var deco = new VoxBuilder();
            var glow = new VoxBuilder();
            var fl = Biome.Floor;
            var wl = Biome.Wall;
            for (int x = 0; x < N; x++)
                for (int z = 0; z < N; z++)
                {
                    var p = CellPos(x, z) - new Vector3(CS / 2, 0, CS / 2);
                    if (open[x, z])
                    {
                        // two-by-two tiles per cell for a finer voxel floor
                        for (int i = 0; i < 2; i++)
                            for (int k = 0; k < 2; k++)
                                fb.Box(p + new Vector3(i, -0.3f, k), new Vector3(1, 0.3f, 1), Vox.Vary(Vox.C(fl[Random.Range(0, fl.Length)]), 0.05f), true, 1 << 3);
                    }
                    else if (NearOpen(x, z))
                    {
                        float hh = WallH + Random.Range(0, 3) * 0.3f;
                        for (int i = 0; i < 2; i++)
                            for (int k = 0; k < 2; k++)
                            {
                                float jh = hh + (Random.value < 0.25f ? 0.4f : 0);
                                wb.Box(p + new Vector3(i, -0.3f, k), new Vector3(1, jh + 0.3f, 1), Vox.Vary(Vox.C(wl[Random.Range(0, wl.Length)]), 0.06f), true, 1 << 3);
                            }
                    }
                }
            var floorGo = Vox.Make("floor", transform, fb, false, false, false);
            var wallGo = Vox.Make("walls", transform, wb, true);
            var col = new GameObject("floorCol");
            col.transform.SetParent(transform, false);
            var bc = col.AddComponent<BoxCollider>();
            bc.center = new Vector3(0, -0.5f, 0);
            bc.size = new Vector3(N * CS, 1f, N * CS);

            // decoration and room lights
            var torch = (Color)Vox.C(Biome.Torch);
            int lights = 0, maxLights = Application.isMobilePlatform ? 6 : 10;
            for (int ri = 0; ri < rooms.Count; ri++)
            {
                var r = rooms[ri];
                // braziers in two corners
                for (int c = 0; c < 2; c++)
                {
                    int cx = c == 0 ? r.xMin : r.xMax - 1, cz = c == 0 ? r.yMin : r.yMax - 1;
                    var p = CellPos(cx, cz);
                    deco.Box(p + new Vector3(-0.35f, 0, -0.35f), new Vector3(0.7f, 0.9f, 0.7f), Vox.Mul(Vox.C(wl[0]), 0.7f));
                    deco.Box(p + new Vector3(-0.5f, 0.9f, -0.5f), new Vector3(1f, 0.25f, 1f), Vox.Mul(Vox.C(wl[0]), 0.8f));
                    glow.Box(p + new Vector3(-0.3f, 1.15f, -0.3f), new Vector3(0.6f, 0.45f, 0.6f), Vox.C(Biome.Torch), false);
                    glow.Box(p + new Vector3(-0.15f, 1.6f, -0.15f), new Vector3(0.3f, 0.3f, 0.3f), Vox.C(0xffe8b0, 200), false);
                }
                if (lights < maxLights)
                {
                    var c = CellPos(Mathf.RoundToInt(r.center.x), Mathf.RoundToInt(r.center.y));
                    var l = Ground.PointLight(transform, c + Vector3.up * 3.2f, torch, Mathf.Max(r.width, r.height) * CS * 0.9f, 1.6f);
                    l.gameObject.AddComponent<Flicker>();
                    lights++;
                }
                // scattered props by biome
                int props = Random.Range(2, 6);
                for (int i = 0; i < props; i++)
                {
                    int x = Random.Range(r.xMin, r.xMax), z = Random.Range(r.yMin, r.yMax);
                    var p = CellPos(x, z) + new Vector3(Random.Range(-0.6f, 0.6f), 0, Random.Range(-0.6f, 0.6f));
                    Prop(deco, glow, p);
                }
            }
            Vox.Make("deco", transform, deco);
            Vox.Make("glow", transform, glow, false, true);
        }

        void Prop(VoxBuilder deco, VoxBuilder glow, Vector3 p)
        {
            switch (Biome.Deco)
            {
                case "crystal":
                    {
                        float h = Random.Range(0.6f, 1.6f);
                        glow.Box(p + new Vector3(-0.15f, 0, -0.15f), new Vector3(0.3f, h, 0.3f), Vox.C(0x7af0ff, 180), false);
                        glow.Box(p + new Vector3(0.15f, 0, -0.05f), new Vector3(0.2f, h * 0.6f, 0.2f), Vox.C(0xbff8ff, 160), false);
                        break;
                    }
                case "shroom":
                    deco.Box(p + new Vector3(-0.08f, 0, -0.08f), new Vector3(0.16f, 0.5f, 0.16f), Vox.C(0xe8dcc8));
                    glow.Box(p + new Vector3(-0.35f, 0.5f, -0.35f), new Vector3(0.7f, 0.2f, 0.7f), Vox.C(0x5affd0, 200), false);
                    break;
                case "ice":
                    deco.Box(p + new Vector3(-0.2f, 0, -0.2f), new Vector3(0.4f, Random.Range(0.6f, 1.4f), 0.4f), Vox.C(0xdff6ff));
                    break;
                case "fire":
                    glow.Box(p + new Vector3(-0.6f, 0.01f, -0.6f), new Vector3(1.2f, 0.04f, 1.2f), Vox.C(0xff6a1a, 220), false);
                    deco.Box(p + new Vector3(-0.3f, 0, 0.6f), new Vector3(0.5f, 0.4f, 0.4f), Vox.C(0x2a1a14));
                    break;
                case "forest":
                    deco.Box(p + new Vector3(-0.6f, 0, -0.1f), new Vector3(1.2f, 0.2f, 0.2f), Vox.C(0x5a3e24));
                    deco.Box(p + new Vector3(-0.3f, 0, -0.3f), new Vector3(0.6f, 0.3f, 0.6f), Vox.Vary(Vox.C(0x3a6a2a), 0.2f));
                    break;
                default:
                    deco.Box(p + new Vector3(-0.3f, 0, -0.3f), new Vector3(0.6f, 0.35f, 0.5f), Vox.Vary(Vox.C(Biome.Wall[0]), 0.1f));
                    deco.Box(p + new Vector3(0.2f, 0, 0.2f), new Vector3(0.3f, 0.2f, 0.3f), Vox.Vary(Vox.C(Biome.Wall[1]), 0.1f));
                    break;
            }
        }

        bool NearOpen(int x, int z)
        {
            for (int dx = -1; dx <= 1; dx++)
                for (int dz = -1; dz <= 1; dz++)
                    if (IsOpen(x + dx, z + dz)) return true;
            return false;
        }

        void Populate()
        {
            var g = Game.I;
            var start = rooms[0];
            var sp = CellPos(Mathf.RoundToInt(start.center.x), Mathf.RoundToInt(start.center.y));
            g.SpawnPlayer(sp + Vector3.up * 0.1f, 0);

            // way back to town in the first room
            var back = sp + new Vector3(-CS, 0, -CS);
            PortalVisual(back, Vox.C(0x6affb0), out _);
            g.AddInteract(back, "Портал в город", () => { Sfx.Play("portal"); g.Go(View.City); });

            // mobs
            var mobs = Biome.Mobs;
            for (int i = 1; i < rooms.Count; i++)
            {
                var r = rooms[i];
                if (BossFloor && i == rooms.Count - 1) continue;
                int count = Mathf.Min(7, Random.Range(2, 4) + Floor / 5);
                for (int k = 0; k < count; k++)
                {
                    var c = CellPos(Random.Range(r.xMin + 1, r.xMax - 1), Random.Range(r.yMin + 1, r.yMax - 1));
                    var d = Data.Mobs[mobs[Random.Range(0, mobs.Length)]];
                    Mob.Spawn(transform, d, c, Floor, Random.value < 0.08f + Floor * 0.004f);
                }
            }

            var last = rooms[rooms.Count - 1];
            var lc = CellPos(Mathf.RoundToInt(last.center.x), Mathf.RoundToInt(last.center.y));
            if (BossFloor)
            {
                var b = Data.Boss(Floor);
                Mob.SpawnBoss(transform, b, lc, Floor);
                var ep = lc + new Vector3(0, 0, CS * 2);
                exitVeil = PortalVisual(ep, Vox.C(0x8a5aff), out _);
                exitVeil.SetActive(false);
                exit = g.AddInteract(ep, "Портал закрыт: победите босса", () => g.Hud.Toast("Сначала победите " + b.Name, new Color(1f, 0.6f, 0.4f)));
            }
            else
            {
                exitVeil = PortalVisual(lc, Vox.C(0x8a5aff), out _);
                exit = g.AddInteract(lc, "Спуститься на этаж " + (Floor + 1), Descend);
            }
        }

        GameObject PortalVisual(Vector3 p, Color32 col, out GameObject frame)
        {
            var fb = new VoxBuilder();
            var stone = Vox.Mul(Vox.C(Biome.Wall[0]), 0.8f);
            fb.Box(p + new Vector3(-1.6f, 0, -0.4f), new Vector3(0.6f, 3.2f, 0.8f), stone);
            fb.Box(p + new Vector3(1.0f, 0, -0.4f), new Vector3(0.6f, 3.2f, 0.8f), stone);
            fb.Box(p + new Vector3(-1.6f, 3.2f, -0.4f), new Vector3(3.2f, 0.6f, 0.8f), stone);
            frame = Vox.Make("portalFrame", transform, fb);
            var vb = new VoxBuilder();
            vb.Box(p + new Vector3(-1.0f, 0.05f, -0.08f), new Vector3(2f, 3.15f, 0.16f), new Color32(col.r, col.g, col.b, 170), false);
            var veil = Vox.Make("portalVeil", transform, vb, false, true);
            veil.AddComponent<Pulse>();
            return veil;
        }

        void Descend()
        {
            var g = Game.I;
            Sfx.Play("portal");
            int next = Floor + 1;
            if (next > g.Hero.floorMax) g.Hero.floorMax = next;
            g.Go(View.Dungeon, next);
        }

        public void OnMobDead(Mob m)
        {
            var g = Game.I;
            if (!cleared && g.Mobs.Count == 0 && !BossFloor)
            {
                cleared = true;
                int bonus = 10 + Floor * 3;
                g.AddGold(bonus);
                g.Hud.Toast("Этаж зачищен! +" + bonus + " золота", new Color(1f, 0.85f, 0.3f));
                Sfx.Play("coin");
            }
        }

        public void OnBossDead(Mob m)
        {
            var g = Game.I;
            g.Hud.Toast(m.Title + " повержен!", new Color(1f, 0.85f, 0.3f));
            if (exitVeil) exitVeil.SetActive(true);
            exit.Label = "Спуститься на этаж " + (Floor + 1) + " (" + Data.Biome(Floor + 1).Name + ")";
            exit.Act = Descend;
            if (Floor + 1 > g.Hero.floorMax) g.Hero.floorMax = Floor + 1;
            g.Persist();
        }
    }

    public class Flicker : MonoBehaviour
    {
        Light l;
        float baseI, seed;
        void Awake() { l = GetComponent<Light>(); baseI = l.intensity; seed = Random.value * 10f; }
        void Update() { l.intensity = baseI * (0.88f + 0.12f * Mathf.PerlinNoise(seed, Time.time * 3f)); }
    }
}
