using UnityEngine;

namespace Dungeons
{
    /// <summary>Pedestal scene behind the hero-select screen.</summary>
    public static class CharsStage
    {
        static Transform root, holder;
        static string shown;

        public static void Build(Transform world)
        {
            root = world;
            shown = null;
            var g = Game.I;
            g.SetAtmosphere(new Color(0.06f, 0.05f, 0.1f), new Color(0.06f, 0.05f, 0.1f), 0.02f,
                new Color(0.45f, 0.4f, 0.6f), new Color(0.3f, 0.25f, 0.35f), new Color(0.1f, 0.08f, 0.1f), new Color(1f, 0.85f, 0.7f), 1.1f);
            var b = new VoxBuilder();
            var stone = Vox.C(0x4a4458);
            for (int i = 0; i < 3; i++)
            {
                float r = 2.4f - i * 0.5f;
                b.Box(new Vector3(-r, i * 0.25f - 0.75f, -r), new Vector3(r * 2, 0.25f, r * 2), Vox.Mul(stone, 1f + i * 0.12f));
            }
            b.Box(new Vector3(-30, -0.8f, -30), new Vector3(60, 0.05f, 60), Vox.C(0x18141e));
            // obelisks
            for (int i = 0; i < 6; i++)
            {
                float a = i * Mathf.PI / 3f;
                var p = new Vector3(Mathf.Cos(a) * 6f, -0.75f, Mathf.Sin(a) * 6f + 2f);
                b.Box(p + new Vector3(-0.4f, 0, -0.4f), new Vector3(0.8f, 3.2f + (i % 2), 0.8f), Vox.Vary(stone));
            }
            Vox.Make("stage", world, b);
            var lgo = new GameObject("rim");
            lgo.transform.SetParent(world, false);
            lgo.transform.position = new Vector3(2, 3, -3);
            var l = lgo.AddComponent<Light>();
            l.type = LightType.Point;
            l.color = new Color(1f, 0.7f, 0.4f);
            l.range = 9;
            l.intensity = 2.2f;
            holder = Vox.Pivot("hero", world, Vector3.zero).transform;
            g.Cam.SetFixed(new Vector3(-1.6f, 1.6f, 5.2f), new Vector3(-1.6f, 0.9f, 0));
        }

        public static void Show(string cls)
        {
            if (holder == null || shown == cls) return;
            shown = cls;
            for (int i = holder.childCount - 1; i >= 0; i--) Object.Destroy(holder.GetChild(i).gameObject);
            var bp = Models.Humanoid(holder, Look.FromClass(Data.Cls(cls)));
            bp.transform.localRotation = Quaternion.Euler(0, 200, 0);
            holder.gameObject.AddComponent<Spin>();
        }
    }

    public class Spin : MonoBehaviour
    {
        void Update() { transform.Rotate(0, 25f * Time.deltaTime, 0); }
    }

    public static class Ground
    {
        /// <summary>Flat voxel ground with colour noise, plus one box collider.</summary>
        public static void Field(Transform parent, float size, float cell, int[] palette, float y = 0)
        {
            var b = new VoxBuilder();
            int n = Mathf.CeilToInt(size / cell);
            for (int x = 0; x < n; x++)
                for (int z = 0; z < n; z++)
                {
                    var c = Vox.Vary(Vox.C(palette[Random.Range(0, palette.Length)]), 0.05f);
                    float h = Random.value < 0.08f ? 0.08f : 0f;
                    b.Box(new Vector3(-size / 2 + x * cell, y - 0.5f, -size / 2 + z * cell), new Vector3(cell, 0.5f + h, cell), c, true, 1 << 3);
                }
            Vox.Make("ground", parent, b);
            var col = new GameObject("groundCol");
            col.transform.SetParent(parent, false);
            var bc = col.AddComponent<BoxCollider>();
            bc.center = new Vector3(0, y - 0.5f, 0);
            bc.size = new Vector3(size, 1f, size);
        }

        public static void Solid(Transform parent, Vector3 center, Vector3 size)
        {
            var go = new GameObject("col");
            go.transform.SetParent(parent, false);
            var bc = go.AddComponent<BoxCollider>();
            bc.center = center;
            bc.size = size;
        }

        public static Light PointLight(Transform parent, Vector3 pos, Color c, float range, float intensity)
        {
            var go = new GameObject("light");
            go.transform.SetParent(parent, false);
            go.transform.position = pos;
            var l = go.AddComponent<Light>();
            l.type = LightType.Point;
            l.color = c;
            l.range = range;
            l.intensity = intensity;
            l.shadows = LightShadows.None;
            return l;
        }
    }

    /// <summary>The hero's homestead: house, garden, trees and the teleport stone to the city.</summary>
    public static class HomeWorld
    {
        public static void Build(Transform w)
        {
            var g = Game.I;
            g.SetAtmosphere(new Color(0.55f, 0.72f, 0.9f), new Color(0.62f, 0.75f, 0.88f), 0.006f,
                new Color(0.7f, 0.78f, 0.95f), new Color(0.55f, 0.6f, 0.55f), new Color(0.3f, 0.28f, 0.2f), new Color(1f, 0.95f, 0.82f), 1.15f);
            Random.InitState(7);
            Ground.Field(w, 80, 2, new[] { 0x5a9a3a, 0x64a442, 0x529034, 0x6aaa48 });

            var b = new VoxBuilder();
            // house
            Models.House(b, new Vector3(0, 0, 8), 8, 6, 3.4f, 0xd8c8a0, 0x9a3a2a, 1);
            Ground.Solid(w, new Vector3(0, 2.5f, 8), new Vector3(8.4f, 5, 6.4f));
            // path
            for (int z = -14; z < 5; z++) b.Box(new Vector3(-1, -0.02f, z), new Vector3(2, 0.06f, 1), Vox.Vary(Vox.C(0xb8a078), 0.06f), true, 1 << 3);
            // fence around the yard (rails along x and z only, posts as single blocks)
            var wood = Vox.C(0x7a5a34);
            for (float x = -14; x <= 14; x += 2)
            {
                if (Mathf.Abs(x) < 1.5f) continue;
                b.Box(new Vector3(x - 0.15f, 0, -16), new Vector3(0.3f, 1.1f, 0.3f), wood);
                // single top rail flush with the post tops, so joints never form a plus shape
                if (x < 14 && Mathf.Abs(x + 2) >= 0.5f) b.Box(new Vector3(x - 0.15f, 0.94f, -15.97f), new Vector3(2.3f, 0.16f, 0.24f), wood);
            }
            // garden beds
            for (int i = 0; i < 4; i++)
            {
                var p = new Vector3(-10 + i * 2.2f, 0, 2);
                b.Box(p, new Vector3(1.6f, 0.25f, 4f), Vox.C(0x5a3e24));
                for (int k = 0; k < 4; k++) b.Box(p + new Vector3(0.5f, 0.25f, 0.4f + k), new Vector3(0.6f, 0.5f, 0.5f), Vox.Vary(Vox.C(0x3aa04a), 0.15f));
            }
            // trees around
            for (int i = 0; i < 40; i++)
            {
                float a = Random.value * Mathf.PI * 2, r = Random.Range(20f, 36f);
                var p = new Vector3(Mathf.Cos(a) * r, 0, Mathf.Sin(a) * r);
                Models.Tree(b, p, Random.Range(2.5f, 4.5f));
            }
            for (int i = 0; i < 6; i++) Models.Tree(b, new Vector3(Random.Range(6f, 14f), 0, Random.Range(-12f, 12f)), Random.Range(2.5f, 3.5f), 0x4a8a3a);
            Vox.Make("home", w, b);

            // teleport stone: dark obelisk with glowing runes
            var tp = new Vector3(0, 0, -10);
            var sb = new VoxBuilder();
            sb.Box(tp + new Vector3(-1.4f, 0, -1.4f), new Vector3(2.8f, 0.3f, 2.8f), Vox.C(0x5a5466));
            sb.Box(tp + new Vector3(-0.5f, 0.3f, -0.5f), new Vector3(1f, 3.2f, 1f), Vox.C(0x3a3448));
            sb.Box(tp + new Vector3(-0.35f, 3.5f, -0.35f), new Vector3(0.7f, 0.5f, 0.7f), Vox.C(0x3a3448));
            Vox.Make("tpstone", w, sb);
            Ground.Solid(w, tp + new Vector3(0, 1.7f, 0), new Vector3(1f, 3.4f, 1f));
            var gb = new VoxBuilder();
            for (int i = 0; i < 4; i++) gb.Box(tp + new Vector3(-0.2f, 0.8f + i * 0.7f, 0.5f), new Vector3(0.4f, 0.3f, 0.05f), Vox.C(0x8a7aff), false);
            Vox.Make("runes", w, gb, false, true);
            Ground.PointLight(w, tp + new Vector3(0, 2, 1.2f), new Color(0.6f, 0.5f, 1f), 6, 1.5f);
            g.AddInteract(tp, "Камень телепорта: в город", () => { Sfx.Play("portal"); g.Go(View.City); }, 2.6f);

            // bed inside the door: rest restores health
            g.AddInteract(new Vector3(0, 0, 4.4f), "Отдохнуть дома", () =>
            {
                g.Player.Hp = g.Hero.MaxHp;
                g.Player.Mp = g.Hero.MaxMp;
                g.Hud.Toast("Силы восстановлены", new Color(0.5f, 1f, 0.6f));
                Sfx.Play("heal");
            });

            g.SpawnPlayer(new Vector3(0, 0.1f, -6), 180);
        }
    }

    /// <summary>Walled hub city: market around a fountain, the healer, the smith and the dungeon portal.</summary>
    public static class CityWorld
    {
        public static void Build(Transform w)
        {
            var g = Game.I;
            g.SetAtmosphere(new Color(0.42f, 0.5f, 0.72f), new Color(0.5f, 0.52f, 0.66f), 0.008f,
                new Color(0.62f, 0.66f, 0.85f), new Color(0.55f, 0.5f, 0.5f), new Color(0.25f, 0.22f, 0.2f), new Color(1f, 0.86f, 0.7f), 1.05f);
            Random.InitState(11);
            Ground.Field(w, 140, 2, new[] { 0x4a8a3a, 0x548f40, 0x4a8236 });

            var b = new VoxBuilder();
            // plaza
            for (int x = -24; x < 24; x++)
                for (int z = -24; z < 24; z++)
                    b.Box(new Vector3(x, -0.02f, z), new Vector3(1, 0.06f, 1), Vox.Vary(Vox.C((x + z) % 2 == 0 ? 0x9a948a : 0x8a8478), 0.04f), true, 1 << 3);
            // walls with towers
            var wallC = Vox.C(0x7a7484);
            const float R = 26;
            for (float t = -R; t < R; t += 2)
            {
                bool gateN = Mathf.Abs(t) < 3;
                bool gateS = Mathf.Abs(t) < 3;
                if (!gateS) WallSeg(b, new Vector3(t, 0, -R), wallC);
                if (!gateN) WallSeg(b, new Vector3(t, 0, R - 1), wallC);
                WallSeg(b, new Vector3(-R, 0, t), wallC);
                WallSeg(b, new Vector3(R - 1, 0, t), wallC);
            }
            Ground.Solid(w, new Vector3(-R + 0.5f, 2.5f, 0), new Vector3(1, 5, R * 2));
            Ground.Solid(w, new Vector3(R - 0.5f, 2.5f, 0), new Vector3(1, 5, R * 2));
            Ground.Solid(w, new Vector3(-R / 2 - 1.5f, 2.5f, -R + 0.5f), new Vector3(R - 3, 5, 1));
            Ground.Solid(w, new Vector3(R / 2 + 1.5f, 2.5f, -R + 0.5f), new Vector3(R - 3, 5, 1));
            Ground.Solid(w, new Vector3(-R / 2 - 1.5f, 2.5f, R - 0.5f), new Vector3(R - 3, 5, 1));
            Ground.Solid(w, new Vector3(R / 2 + 1.5f, 2.5f, R - 0.5f), new Vector3(R - 3, 5, 1));
            foreach (var c in new[] { new Vector2(-R, -R), new Vector2(R - 3, -R), new Vector2(-R, R - 3), new Vector2(R - 3, R - 3) })
            {
                b.Box(new Vector3(c.x, 0, c.y), new Vector3(3, 7, 3), Vox.Mul(wallC, 0.9f));
                for (int i = 0; i < 3; i++) for (int k = 0; k < 3; k++) if ((i + k) % 2 == 0) b.Box(new Vector3(c.x + i, 7, c.y + k), new Vector3(1, 0.8f, 1), wallC);
                b.Box(new Vector3(c.x + 1.2f, 4, c.y + 3f), new Vector3(0.6f, 2f, 0.05f), Vox.C(0x2a4a9a)); // banner
            }

            // fountain (round basin built from rings of blocks)
            var stone = Vox.C(0xb0aaa0);
            for (int i = 0; i < 28; i++)
            {
                float a = i * Mathf.PI * 2 / 28;
                b.BoxC(new Vector3(Mathf.Cos(a) * 3.2f, 0.4f, Mathf.Sin(a) * 3.2f), new Vector3(0.9f, 0.8f, 0.9f), stone);
            }
            b.BoxC(new Vector3(0, 0.15f, 0), new Vector3(5.6f, 0.3f, 5.6f), Vox.C(0x3a7ab8));
            b.BoxC(new Vector3(0, 1.1f, 0), new Vector3(0.9f, 2.2f, 0.9f), stone);
            b.BoxC(new Vector3(0, 2.3f, 0), new Vector3(1.8f, 0.3f, 1.8f), stone);
            Ground.Solid(w, new Vector3(0, 1, 0), new Vector3(6.4f, 2f, 6.4f));

            // market stalls with striped awnings
            int[] awn = { 0xc03a3a, 0x3a6ac0, 0xd0a030, 0x3a9a5a };
            for (int i = 0; i < 8; i++)
            {
                float a = i * Mathf.PI * 2 / 8 + Mathf.PI / 8;
                var p = new Vector3(Mathf.Cos(a) * 9f, 0, Mathf.Sin(a) * 9f);
                Stall(b, p, awn[i % awn.Length]);
                Ground.Solid(w, p + new Vector3(0, 0.5f, 0), new Vector3(2.2f, 1f, 1.4f));
            }

            // houses along the streets
            int[] walls = { 0xd8c8a0, 0xc8b898, 0xe0d0b0, 0xbfb08a };
            int[] roofs = { 0x9a3a2a, 0x3a5a8a, 0x6a4a2a, 0x7a2a3a };
            var spots = new[]
            {
                new Vector3(-18, 0, -18), new Vector3(-10, 0, -19), new Vector3(10, 0, -19), new Vector3(18, 0, -18),
                new Vector3(-19, 0, -6), new Vector3(-19, 0, 6), new Vector3(19, 0, -6), new Vector3(19, 0, 6),
                new Vector3(-18, 0, 18), new Vector3(-10, 0, 19), new Vector3(10, 0, 19), new Vector3(18, 0, 18),
            };
            for (int i = 0; i < spots.Length; i++)
            {
                float hw = 6, hd = 5, hh = 3.2f + (i % 3) * 0.6f;
                int face = spots[i].z < -15 ? 0 : spots[i].z > 15 ? 1 : spots[i].x < 0 ? 2 : 3;
                Models.House(b, spots[i], hw, hd, hh, walls[i % walls.Length], roofs[i % roofs.Length], face);
                Ground.Solid(w, spots[i] + new Vector3(0, 2.5f, 0), new Vector3(hw + 0.4f, 5, hd + 0.4f));
            }

            // forest outside the walls
            for (int i = 0; i < 120; i++)
            {
                float a = Random.value * Mathf.PI * 2, r = Random.Range(32f, 64f);
                Models.Tree(b, new Vector3(Mathf.Cos(a) * r, 0, Mathf.Sin(a) * r), Random.Range(2.5f, 5f));
            }
            Vox.Make("city", w, b);

            // dungeon portal arch on the north side
            var pp = new Vector3(0, 0, 21);
            var ab = new VoxBuilder();
            var ac = Vox.C(0x4a4458);
            ab.Box(pp + new Vector3(-2.6f, 0, -0.6f), new Vector3(1, 5, 1.2f), ac);
            ab.Box(pp + new Vector3(1.6f, 0, -0.6f), new Vector3(1, 5, 1.2f), ac);
            ab.Box(pp + new Vector3(-2.6f, 5, -0.6f), new Vector3(5.2f, 1, 1.2f), ac);
            ab.Box(pp + new Vector3(-1.8f, 6, -0.4f), new Vector3(3.6f, 0.5f, 0.8f), Vox.Mul(ac, 1.2f));
            Vox.Make("arch", w, ab);
            Ground.Solid(w, pp + new Vector3(-2.1f, 2.5f, 0), new Vector3(1, 5, 1.2f));
            Ground.Solid(w, pp + new Vector3(2.1f, 2.5f, 0), new Vector3(1, 5, 1.2f));
            var vb = new VoxBuilder();
            vb.Box(pp + new Vector3(-1.6f, 0.1f, -0.1f), new Vector3(3.2f, 4.9f, 0.2f), Vox.C(0x8a5aff, 170), false);
            var veil = Vox.Make("veil", w, vb, false, true);
            veil.AddComponent<Pulse>();
            Ground.PointLight(w, pp + new Vector3(0, 2.5f, -1.5f), new Color(0.6f, 0.4f, 1f), 9, 2f);
            g.AddInteract(pp + new Vector3(0, 0, -1.2f), "Портал подземелий", g.OpenDungeonGate, 3f);

            // home teleport stone by the south gate
            var hs = new Vector3(5, 0, -21);
            var hb = new VoxBuilder();
            hb.Box(hs + new Vector3(-0.5f, 0, -0.5f), new Vector3(1, 2.8f, 1), Vox.C(0x3a3448));
            Vox.Make("homeStone", w, hb);
            var hg = new VoxBuilder();
            for (int i = 0; i < 3; i++) hg.Box(hs + new Vector3(-0.2f, 0.6f + i * 0.7f, 0.5f), new Vector3(0.4f, 0.3f, 0.05f), Vox.C(0x6affb0), false);
            Vox.Make("homeRunes", w, hg, false, true);
            Ground.Solid(w, hs + new Vector3(0, 1.4f, 0), new Vector3(1, 2.8f, 1));
            g.AddInteract(hs, "Камень телепорта: домой", () => { Sfx.Play("portal"); g.Go(View.Home); });

            // healer house and smith: services
            g.AddInteract(spots[4] + new Vector3(3.6f, 0, 0), "Дом исцеления", Healer);
            g.AddInteract(spots[6] + new Vector3(-3.6f, 0, 0), "Кузница", Smith);
            g.AddInteract(new Vector3(Mathf.Cos(Mathf.PI / 8) * 9f, 0, Mathf.Sin(Mathf.PI / 8) * 9f - 1.6f), "Лавка зелий", Potions);

            // lamps
            for (int i = 0; i < 4; i++)
            {
                float a = i * Mathf.PI / 2;
                Ground.PointLight(w, new Vector3(Mathf.Cos(a) * 14f, 3, Mathf.Sin(a) * 14f), new Color(1f, 0.75f, 0.45f), 10, 1.2f);
            }

            g.SpawnPlayer(new Vector3(5, 0.1f, -18.5f), 0);
        }

        static void WallSeg(VoxBuilder b, Vector3 p, Color32 c)
        {
            b.Box(p, new Vector3(2, 4.4f, 1), Vox.Vary(c, 0.05f));
            b.Box(p + new Vector3(0, 4.4f, 0), new Vector3(1, 0.7f, 1), Vox.Vary(c, 0.05f));
        }

        static void Stall(VoxBuilder b, Vector3 p, int col)
        {
            var wood = Vox.C(0x6a4a2a);
            b.Box(p + new Vector3(-1.1f, 0, -0.7f), new Vector3(2.2f, 1f, 1.4f), wood);
            b.Box(p + new Vector3(-1.1f, 0, -0.75f), new Vector3(0.2f, 2.6f, 0.2f), wood);
            b.Box(p + new Vector3(0.9f, 0, -0.75f), new Vector3(0.2f, 2.6f, 0.2f), wood);
            for (int i = 0; i < 6; i++)
                b.Box(p + new Vector3(-1.3f + i * 0.433f, 2.6f, -1.1f), new Vector3(0.433f, 0.15f, 2.2f), Vox.C(i % 2 == 0 ? col : 0xf0e8d8));
            for (int i = 0; i < 3; i++) b.Box(p + new Vector3(-0.8f + i * 0.6f, 1f, -0.4f), new Vector3(0.4f, 0.35f, 0.4f), Vox.Vary(Vox.C(0xd0803a), 0.2f));
        }

        static void Healer()
        {
            var g = Game.I;
            var h = g.Hero;
            int cost = 5 + h.lv * 2;
            g.Hud.Modal("Дом исцеления", "Целительница восстановит здоровье и ману.\nЦена: " + cost + " золота. У вас: " + h.gold + ".", new[]
            {
                new Hud.Btn("Исцелиться", () =>
                {
                    if (h.gold < cost) { g.Hud.Toast("Не хватает золота", Color.gray); return; }
                    h.gold -= cost;
                    g.Player.Hp = h.MaxHp;
                    g.Player.Mp = h.MaxMp;
                    Sfx.Play("heal");
                }),
                new Hud.Btn("Уйти", null, true),
            });
        }

        static void Smith()
        {
            var g = Game.I;
            var h = g.Hero;
            int wc = 40 + h.weaponLv * h.weaponLv * 25 + h.weaponLv * 30;
            int ac = 40 + h.armorLv * h.armorLv * 25 + h.armorLv * 30;
            g.Hud.Modal("Кузница", h.Def.WeaponName + ": +" + h.weaponLv + " (урон " + Mathf.RoundToInt(h.Atk) + ")\nДоспех: +" + h.armorLv + "\nЗолото: " + h.gold, new[]
            {
                new Hud.Btn("Улучшить оружие за " + wc, () =>
                {
                    if (h.gold < wc) { g.Hud.Toast("Не хватает золота", Color.gray); Smith(); return; }
                    h.gold -= wc; h.weaponLv++; Sfx.Play("coin"); Smith();
                }),
                new Hud.Btn("Улучшить доспех за " + ac, () =>
                {
                    if (h.gold < ac) { g.Hud.Toast("Не хватает золота", Color.gray); Smith(); return; }
                    h.gold -= ac; h.armorLv++; Sfx.Play("coin"); Smith();
                }),
                new Hud.Btn("Уйти", null, true),
            });
        }

        static void Potions()
        {
            var g = Game.I;
            var h = g.Hero;
            int cost = 15 + h.lv * 3;
            g.Hud.Modal("Лавка зелий", "Зелье здоровья восстанавливает 45% здоровья.\nЦена: " + cost + ". Зелий: " + h.potions + ". Золото: " + h.gold, new[]
            {
                new Hud.Btn("Купить зелье", () =>
                {
                    if (h.gold < cost) { g.Hud.Toast("Не хватает золота", Color.gray); Potions(); return; }
                    h.gold -= cost; h.potions++; Sfx.Play("coin"); Potions();
                }),
                new Hud.Btn("Уйти", null, true),
            });
        }
    }

    public class Pulse : MonoBehaviour
    {
        MaterialPropertyBlock mpb;
        Renderer r;
        void Awake() { r = GetComponent<Renderer>(); mpb = new MaterialPropertyBlock(); }
        void Update()
        {
            float k = 0.65f + 0.35f * Mathf.Sin(Time.time * 2.5f);
            mpb.SetColor("_Color", new Color(1, 1, 1, k));
            r.SetPropertyBlock(mpb);
        }
    }
}
