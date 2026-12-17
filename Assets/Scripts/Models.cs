using UnityEngine;

namespace Dungeons
{
    /// <summary>Voxel humanoid with limb pivots and a simple procedural walk / swing.</summary>
    public class Biped : MonoBehaviour
    {
        public Transform legL, legR, armL, armR, body, head, cape;
        public float move;          // 0..1 walk blend, set by the controller
        float walkT, atkT, atkDur = 0.32f, castT;
        public bool bobFly;

        public void Attack(float dur = 0.32f) { atkT = atkDur = dur; }
        public void Cast() { castT = 0.45f; }

        void Update()
        {
            float dt = Time.deltaTime;
            walkT += dt * (4f + 6f * move);
            float sw = Mathf.Sin(walkT * 1.6f) * 40f * move;
            if (legL) legL.localRotation = Quaternion.Euler(sw, 0, 0);
            if (legR) legR.localRotation = Quaternion.Euler(-sw, 0, 0);
            if (armL) armL.localRotation = Quaternion.Euler(-sw * 0.7f, 0, 0);
            float armRx = sw * 0.7f;
            if (atkT > 0)
            {
                atkT -= dt;
                float k = 1f - Mathf.Clamp01(atkT / atkDur);
                armRx = k < 0.35f ? Mathf.Lerp(0, -150, k / 0.35f) : Mathf.Lerp(-150, 30, (k - 0.35f) / 0.65f);
            }
            if (castT > 0)
            {
                castT -= dt;
                armRx = -95f;
                if (armL) armL.localRotation = Quaternion.Euler(-95f, 0, 0);
            }
            if (armR) armR.localRotation = Quaternion.Euler(armRx, 0, 0);
            if (body)
            {
                float bob = Mathf.Abs(Mathf.Sin(walkT * 1.6f)) * 0.05f * move;
                if (bobFly) bob = Mathf.Sin(walkT * 0.8f) * 0.15f;
                body.localPosition = new Vector3(0, bob, 0);
            }
            if (cape) cape.localRotation = Quaternion.Euler(8f + 25f * move + Mathf.Sin(walkT) * 4f, 0, 0);
        }
    }

    public struct Look
    {
        public Color32 skin, body, trim, pants, boots, hair, cape;
        public bool hasCape, robe, helmet, hood;
        public string weapon;
        public static Look FromClass(ClassDef c)
        {
            return new Look
            {
                skin = Vox.C(0xe0b48a), body = Vox.C(c.Body), trim = Vox.C(c.Trim), pants = Vox.C(c.Pants),
                boots = Vox.C(c.Boots), hair = Vox.C(c.Hair), cape = Vox.C(c.Cape), hasCape = true, robe = c.Robe,
                weapon = c.Weapon, helmet = c.Id == "warrior" || c.Id == "paladin", hood = c.Id == "hunter"
            };
        }
    }

    public static class Models
    {
        const float U = 0.1f; // one voxel

        static Vector3 V(float x, float y, float z) => new Vector3(x * U, y * U, z * U);

        /// <summary>Hero-sized humanoid, about 2 units tall, facing +Z.</summary>
        public static Biped Humanoid(Transform parent, Look L, float scale = 1f)
        {
            var root = new GameObject("Biped");
            root.transform.SetParent(parent, false);
            root.transform.localScale = Vector3.one * scale;
            var bp = root.AddComponent<Biped>();
            var bodyT = Vox.Pivot("body", root.transform, Vector3.zero).transform;
            bp.body = bodyT;

            // legs (pivot at hip)
            for (int s = -1; s <= 1; s += 2)
            {
                var leg = Vox.Pivot(s < 0 ? "legL" : "legR", bodyT, V(s * 1.7f, 9, 0)).transform;
                var b = new VoxBuilder();
                b.Box(V(-1.4f, -9, -1.5f), V(2.8f, 7, 3), L.pants);
                b.Box(V(-1.5f, -9.2f, -1.7f), V(3, 2.4f, 3.6f), L.boots);
                Vox.Make("m", leg, b);
                if (s < 0) bp.legL = leg; else bp.legR = leg;
            }

            // torso
            {
                var b = new VoxBuilder();
                b.Box(V(-3.3f, 9, -2), V(6.6f, 7.4f, 4), L.body);
                b.Box(V(-3.4f, 9.6f, -2.1f), V(6.8f, 1, 4.2f), L.trim); // belt
                b.Box(V(-0.6f, 9.4f, 2f), V(1.2f, 1.4f, 0.3f), Vox.C(0xd8b050)); // buckle
                b.Box(V(-3.6f, 15.2f, -2.2f), V(7.2f, 1.4f, 4.4f), L.trim); // shoulders
                if (L.robe) b.Box(V(-3.5f, 1.2f, -2.2f), V(7f, 8.2f, 4.4f), L.body);
                Vox.Make("m", bodyT, b);
            }

            // arms (pivot at shoulder)
            for (int s = -1; s <= 1; s += 2)
            {
                var arm = Vox.Pivot(s < 0 ? "armL" : "armR", bodyT, V(s * 4.6f, 15.6f, 0)).transform;
                var b = new VoxBuilder();
                b.Box(V(-1.2f, -6.2f, -1.2f), V(2.4f, 7, 2.4f), L.body);
                b.Box(V(-1.3f, -1.2f, -1.3f), V(2.6f, 2.2f, 2.6f), L.trim);
                b.Box(V(-1.1f, -7.4f, -1.1f), V(2.2f, 1.4f, 2.2f), L.skin);
                Vox.Make("m", arm, b);
                if (s < 0) bp.armL = arm; else bp.armR = arm;
            }

            // head
            {
                var head = Vox.Pivot("head", bodyT, V(0, 16.4f, 0)).transform;
                var b = new VoxBuilder();
                b.Box(V(-2.4f, 0, -2.4f), V(4.8f, 4.8f, 4.8f), L.skin);
                b.Box(V(-1.4f, 2.2f, 2.35f), V(0.9f, 0.9f, 0.2f), Vox.C(0x1a1420));
                b.Box(V(0.5f, 2.2f, 2.35f), V(0.9f, 0.9f, 0.2f), Vox.C(0x1a1420));
                if (L.helmet)
                {
                    b.Box(V(-2.7f, 3.2f, -2.7f), V(5.4f, 2.2f, 5.4f), L.trim);
                    b.Box(V(-2.7f, 0.4f, -2.7f), V(5.4f, 3f, 1.2f), L.trim);
                    b.Box(V(-0.3f, 5.4f, -1.6f), V(0.6f, 1.2f, 3.6f), L.body); // crest along the head, front to back
                }
                else if (L.hood)
                {
                    b.Box(V(-2.7f, 3.4f, -2.7f), V(5.4f, 1.8f, 5.4f), L.cape);
                    b.Box(V(-2.7f, 0.2f, -2.7f), V(5.4f, 3.4f, 1.4f), L.cape);
                }
                else
                {
                    b.Box(V(-2.6f, 3.8f, -2.6f), V(5.2f, 1.4f, 5.2f), L.hair);
                    b.Box(V(-2.6f, 0.8f, -2.6f), V(5.2f, 3.2f, 1.2f), L.hair);
                }
                Vox.Make("m", head, b);
                bp.head = head;
            }

            if (L.hasCape)
            {
                var cp = Vox.Pivot("cape", bodyT, V(0, 15.8f, -2.2f)).transform;
                var b = new VoxBuilder();
                b.Box(V(-3f, -12.5f, -0.6f), V(6f, 12.5f, 0.6f), L.cape);
                Vox.Make("m", cp, b);
                bp.cape = cp;
            }

            if (!string.IsNullOrEmpty(L.weapon)) Weapon(bp.armR, L.weapon, L.trim);
            return bp;
        }

        /// <summary>Weapons are held pointing forward from the hand. No crossguards.</summary>
        public static void Weapon(Transform hand, string kind, Color32 trim)
        {
            var w = Vox.Pivot("weapon", hand, V(0, -7f, 0)).transform;
            var b = new VoxBuilder();
            var wood = Vox.C(0x6a4a2a);
            var steel = Vox.C(0xc8ccd4);
            switch (kind)
            {
                case "blade":
                    b.Box(V(-0.5f, -0.5f, -1.5f), V(1, 1, 3), Vox.C(0x4a3020)); // grip
                    b.Box(V(-0.9f, -0.9f, 1.5f), V(1.8f, 1.8f, 1), trim);      // round guard ring
                    b.Box(V(-0.35f, -0.8f, 2.5f), V(0.7f, 1.6f, 10), steel);   // blade
                    b.Box(V(-0.3f, -0.5f, 12.5f), V(0.6f, 1, 1.2f), steel);
                    break;
                case "hammer":
                    b.Box(V(-0.5f, -0.5f, -2), V(1, 1, 11), wood);
                    b.Box(V(-1.6f, -1.6f, 8), V(3.2f, 3.2f, 4.2f), steel);
                    b.Box(V(-1.7f, -1.7f, 9.6f), V(3.4f, 3.4f, 1f), trim);
                    break;
                case "staff":
                    b.Box(V(-0.5f, -0.5f, -5), V(1, 1, 16), wood);
                    b.Box(V(-1.3f, -1.3f, 11), V(2.6f, 2.6f, 2.6f), Vox.C(0x7ad0ff));
                    break;
                case "wand":
                    b.Box(V(-0.4f, -0.4f, -1.5f), V(0.8f, 0.8f, 8), Vox.C(0xe8dcc0));
                    b.Box(V(-1.2f, -1.2f, 6.5f), V(2.4f, 2.4f, 2.4f), Vox.C(0xffe08a));
                    break;
                case "bow":
                    for (int i = -6; i <= 6; i++)
                    {
                        float z = 2.5f - Mathf.Abs(i) * 0.25f;
                        b.Box(V(-0.4f, i - 0.5f, z), V(0.8f, 1, 0.8f), wood);
                    }
                    b.Box(V(-0.1f, -6, 0.6f), V(0.2f, 12, 0.2f), Vox.C(0xe8e0d0));
                    w.localRotation = Quaternion.Euler(0, 0, 0);
                    break;
            }
            Vox.Make("m", w, b);
        }

        public static GameObject Mob(Transform parent, MobDef d, out Biped anim)
        {
            anim = null;
            var col = Vox.C(d.Col);
            var dark = Vox.Mul(col, 0.6f);
            var eye = Vox.C(d.Ranged ? 0xffe060 : 0xff4a3a);
            float s = d.H / 2f;
            var root = new GameObject("mob_" + d.Id);
            root.transform.SetParent(parent, false);
            switch (d.Shape)
            {
                case MobShape.Biped:
                {
                    var L = new Look { skin = Vox.Mul(col, 1.1f), body = col, trim = dark, pants = dark, boots = Vox.Mul(col, 0.4f), hair = dark, cape = dark, weapon = d.Ranged ? "wand" : "blade" };
                    anim = Humanoid(root.transform, L, s);
                    break;
                }
                case MobShape.Beast:
                {
                    var b = new VoxBuilder();
                    float k = s * 1.2f;
                    b.Box(new Vector3(-0.35f, 0.45f, -0.7f) * k, new Vector3(0.7f, 0.55f, 1.4f) * k, col);
                    b.Box(new Vector3(-0.3f, 0.65f, 0.6f) * k, new Vector3(0.6f, 0.5f, 0.55f) * k, Vox.Mul(col, 1.1f));
                    b.Box(new Vector3(-0.15f, 0.65f, 1.1f) * k, new Vector3(0.3f, 0.25f, 0.25f) * k, dark);
                    b.Box(new Vector3(-0.2f, 0.95f, 1.12f) * k, new Vector3(0.1f, 0.1f, 0.05f) * k, eye);
                    b.Box(new Vector3(0.1f, 0.95f, 1.12f) * k, new Vector3(0.1f, 0.1f, 0.05f) * k, eye);
                    b.Box(new Vector3(-0.28f, 1.1f, 0.7f) * k, new Vector3(0.14f, 0.2f, 0.14f) * k, dark);
                    b.Box(new Vector3(0.14f, 1.1f, 0.7f) * k, new Vector3(0.14f, 0.2f, 0.14f) * k, dark);
                    b.Box(new Vector3(-0.08f, 0.75f, -0.95f) * k, new Vector3(0.16f, 0.16f, 0.35f) * k, dark);
                    foreach (var p in new[] { new Vector2(-0.3f, -0.55f), new Vector2(0.15f, -0.55f), new Vector2(-0.3f, 0.4f), new Vector2(0.15f, 0.4f) })
                        b.Box(new Vector3(p.x, 0, p.y) * k, new Vector3(0.15f, 0.48f, 0.15f) * k, dark);
                    Vox.Make("m", root.transform, b);
                    break;
                }
                case MobShape.Bug:
                {
                    var b = new VoxBuilder();
                    float k = s * 1.3f;
                    b.Box(new Vector3(-0.45f, 0.2f, -0.6f) * k, new Vector3(0.9f, 0.45f, 0.95f) * k, col);
                    b.Box(new Vector3(-0.3f, 0.2f, 0.35f) * k, new Vector3(0.6f, 0.35f, 0.4f) * k, dark);
                    b.Box(new Vector3(-0.22f, 0.4f, 0.74f) * k, new Vector3(0.1f, 0.1f, 0.04f) * k, eye);
                    b.Box(new Vector3(0.12f, 0.4f, 0.74f) * k, new Vector3(0.1f, 0.1f, 0.04f) * k, eye);
                    for (int i = 0; i < 3; i++)
                    {
                        float z = -0.4f + i * 0.35f;
                        b.Box(new Vector3(-0.85f, 0, z) * k, new Vector3(0.45f, 0.08f, 0.08f) * k, dark);
                        b.Box(new Vector3(0.4f, 0, z) * k, new Vector3(0.45f, 0.08f, 0.08f) * k, dark);
                    }
                    Vox.Make("m", root.transform, b);
                    break;
                }
                case MobShape.Blob:
                {
                    var b = new VoxBuilder();
                    float k = s * 1.2f;
                    if (d.Id == "shroom" || d.Id == "thorn")
                    {
                        b.Box(new Vector3(-0.25f, 0, -0.25f) * k, new Vector3(0.5f, 0.9f, 0.5f) * k, Vox.C(0xe8dcc8));
                        b.Box(new Vector3(-0.6f, 0.9f, -0.6f) * k, new Vector3(1.2f, 0.35f, 1.2f) * k, col);
                        b.Box(new Vector3(-0.4f, 1.25f, -0.4f) * k, new Vector3(0.8f, 0.2f, 0.8f) * k, col);
                        b.Box(new Vector3(-0.15f, 0.55f, 0.25f) * k, new Vector3(0.1f, 0.1f, 0.03f) * k, eye);
                        b.Box(new Vector3(0.05f, 0.55f, 0.25f) * k, new Vector3(0.1f, 0.1f, 0.03f) * k, eye);
                    }
                    else
                    {
                        b.Box(new Vector3(-0.5f, 0, -0.5f) * k, new Vector3(1f, 0.6f, 1f) * k, col);
                        b.Box(new Vector3(-0.38f, 0.6f, -0.38f) * k, new Vector3(0.76f, 0.25f, 0.76f) * k, Vox.Mul(col, 1.15f));
                        b.Box(new Vector3(-0.25f, 0.35f, 0.5f) * k, new Vector3(0.14f, 0.14f, 0.03f) * k, Vox.C(0x1a1420));
                        b.Box(new Vector3(0.11f, 0.35f, 0.5f) * k, new Vector3(0.14f, 0.14f, 0.03f) * k, Vox.C(0x1a1420));
                    }
                    Vox.Make("m", root.transform, b);
                    break;
                }
                case MobShape.Flyer:
                {
                    var body = Vox.Pivot("body", root.transform, Vector3.zero).transform;
                    var b = new VoxBuilder();
                    float k = s;
                    float y = 1.3f;
                    if (d.Id == "eye" || d.Id == "prism")
                    {
                        b.Box(new Vector3(-0.4f, y - 0.4f, -0.4f) * k, new Vector3(0.8f, 0.8f, 0.8f) * k, col);
                        b.Box(new Vector3(-0.2f, y - 0.2f, 0.4f) * k, new Vector3(0.4f, 0.4f, 0.05f) * k, Vox.C(0xf8f0e0));
                        b.Box(new Vector3(-0.08f, y - 0.08f, 0.45f) * k, new Vector3(0.16f, 0.16f, 0.03f) * k, Vox.C(0x1a1420));
                    }
                    else
                    {
                        b.Box(new Vector3(-0.22f, y - 0.25f, -0.3f) * k, new Vector3(0.44f, 0.5f, 0.6f) * k, col);
                        b.Box(new Vector3(-0.8f, y, -0.15f) * k, new Vector3(0.58f, 0.06f, 0.4f) * k, dark);
                        b.Box(new Vector3(0.22f, y, -0.15f) * k, new Vector3(0.58f, 0.06f, 0.4f) * k, dark);
                        b.Box(new Vector3(-0.14f, y, 0.3f) * k, new Vector3(0.08f, 0.08f, 0.03f) * k, eye);
                        b.Box(new Vector3(0.06f, y, 0.3f) * k, new Vector3(0.08f, 0.08f, 0.03f) * k, eye);
                    }
                    Vox.Make("m", body, b);
                    var bp = root.AddComponent<Biped>();
                    bp.body = body;
                    bp.bobFly = true;
                    anim = bp;
                    break;
                }
            }
            return root;
        }

        /// <summary>Large stone guardian used for every boss, tinted per dungeon.</summary>
        public static Biped Golem(Transform parent, BossDef d)
        {
            var L = new Look
            {
                skin = Vox.C(d.Stone2), body = Vox.C(d.Stone), trim = Vox.C(d.Vein), pants = Vox.C(d.Stone2),
                boots = Vox.Mul(Vox.C(d.Stone), 0.7f), hair = Vox.C(d.Stone2), cape = Vox.C(d.Stone), weapon = "hammer"
            };
            var bp = Humanoid(parent, L, 2.2f);
            // glowing core on the chest
            var b = new VoxBuilder();
            b.BoxC(V(0, 12.8f, 2.2f), V(2.2f, 2.2f, 0.6f), Vox.C(d.Core), false);
            Vox.Make("core", bp.body, b, false, true);
            return bp;
        }

        public static void Tree(VoxBuilder b, Vector3 p, float h, int leaf = 0x3a7a34)
        {
            b.Box(p + new Vector3(-0.25f, 0, -0.25f), new Vector3(0.5f, h, 0.5f), Vox.Vary(Vox.C(0x5a3e24)));
            float r = 1.1f + h * 0.25f;
            b.Box(p + new Vector3(-r, h - 0.4f, -r), new Vector3(r * 2, 1.1f, r * 2), Vox.Vary(Vox.C(leaf)));
            b.Box(p + new Vector3(-r * 0.75f, h + 0.7f, -r * 0.75f), new Vector3(r * 1.5f, 0.9f, r * 1.5f), Vox.Vary(Vox.C(leaf), 0.12f));
            b.Box(p + new Vector3(-r * 0.4f, h + 1.6f, -r * 0.4f), new Vector3(r * 0.8f, 0.6f, r * 0.8f), Vox.Vary(Vox.C(leaf), 0.12f));
        }

        /// <summary>Simple house. face: 0 = door on +z, 1 = -z, 2 = +x, 3 = -x.</summary>
        public static void House(VoxBuilder b, Vector3 p, float w, float d, float h, int wall, int roof, int face = 0)
        {
            var wallC = Vox.C(wall);
            var beam = Vox.C(0x5a3e24);
            b.Box(p + new Vector3(-w / 2, 0, -d / 2), new Vector3(w, h, d), wallC);
            // timber corners
            foreach (var c in new[] { new Vector2(-w / 2 - 0.1f, -d / 2 - 0.1f), new Vector2(w / 2 - 0.3f, -d / 2 - 0.1f), new Vector2(-w / 2 - 0.1f, d / 2 - 0.3f), new Vector2(w / 2 - 0.3f, d / 2 - 0.3f) })
                b.Box(p + new Vector3(c.x, 0, c.y), new Vector3(0.4f, h, 0.4f), beam);
            // door and two windows on the chosen face
            var door = Vox.C(0x4a3020);
            var win = Vox.C(0xffd88a);
            bool alongX = face < 2;
            float half = alongX ? d / 2 : w / 2;
            float span = alongX ? w : d;
            float sgn = (face == 0 || face == 2) ? 1 : -1;
            System.Action<float, float, float, float, Color32> panel = (u, y, sw, sh, col) =>
            {
                if (alongX) b.Box(p + new Vector3(u, y, sgn > 0 ? half : -half - 0.1f), new Vector3(sw, sh, 0.1f), col, false);
                else b.Box(p + new Vector3(sgn > 0 ? half : -half - 0.1f, y, u), new Vector3(0.1f, sh, sw), col, false);
            };
            panel(-0.5f, 0, 1f, 1.9f, door);
            panel(-span / 2 + 0.6f, h * 0.5f, 0.8f, 0.8f, win);
            panel(span / 2 - 1.4f, h * 0.5f, 0.8f, 0.8f, win);
            // stepped roof
            var roofC = Vox.C(roof);
            int steps = 5;
            for (int i = 0; i < steps; i++)
            {
                float t = i / (float)steps;
                float ww = (w + 0.8f) * (1 - t);
                b.Box(p + new Vector3(-ww / 2, h + i * 0.45f, -d / 2 - 0.4f), new Vector3(ww, 0.45f, d + 0.8f), Vox.Vary(roofC, 0.05f));
            }
        }
    }
}
