using UnityEngine;

namespace Dungeons
{
    public class Mob : MonoBehaviour
    {
        public MobDef def;
        public float Hp, MaxHp, Dmg;
        public bool Dead, IsBoss, Aggro;
        public string Title;
        public float Radius = 0.5f;
        public float LastHurt = -99f;

        Biped anim;
        Transform model;
        float cd, windT, flashT, slamT = 4f, slamWind, deathT;
        bool summoned;
        Vector3 knock;
        Renderer[] rends;
        MaterialPropertyBlock mpb;
        BossDef boss;
        int floor;

        public static Mob Spawn(Transform parent, MobDef d, Vector3 pos, int floor, bool elite = false)
        {
            var go = new GameObject("Mob");
            go.transform.SetParent(parent, false);
            go.transform.position = pos;
            go.transform.rotation = Quaternion.Euler(0, Random.Range(0, 360f), 0);
            var m = go.AddComponent<Mob>();
            m.def = d;
            m.floor = floor;
            float hpK = 1f + 0.14f * (floor - 1);
            float dmgK = 1f + 0.08f * (floor - 1);
            if (elite) { hpK *= 2.2f; dmgK *= 1.3f; }
            m.MaxHp = m.Hp = d.Hp * hpK;
            m.Dmg = d.Dmg * dmgK;
            m.Title = elite ? d.Name + " (элита)" : d.Name;
            m.Radius = Mathf.Clamp(d.H * 0.28f, 0.35f, 0.9f);
            m.model = Models.Mob(go.transform, d, out m.anim).transform;
            if (elite) m.model.localScale = Vector3.one * 1.25f;
            m.cd = Random.Range(0.3f, d.Cd);
            m.Setup();
            Game.I.Mobs.Add(m);
            return m;
        }

        public static Mob SpawnBoss(Transform parent, BossDef b, Vector3 pos, int floor)
        {
            var go = new GameObject("Boss");
            go.transform.SetParent(parent, false);
            go.transform.position = pos;
            var m = go.AddComponent<Mob>();
            m.boss = b;
            m.floor = floor;
            m.IsBoss = true;
            m.def = new MobDef { Id = "boss", Name = b.Name, Hp = 900, Dmg = 22, Spd = 2.2f, Range = 3.2f, Cd = 1.8f, H = 4.4f, Col = b.Stone };
            float k = 1f + 0.16f * (floor - 1);
            m.MaxHp = m.Hp = m.def.Hp * k;
            m.Dmg = m.def.Dmg * (1f + 0.08f * (floor - 1));
            m.Title = b.Name;
            m.Radius = 1.4f;
            m.anim = Models.Golem(go.transform, b);
            m.model = m.anim.transform;
            m.Setup();
            Game.I.Mobs.Add(m);
            return m;
        }

        void Setup()
        {
            rends = GetComponentsInChildren<Renderer>();
            mpb = new MaterialPropertyBlock();
        }

        void SetFlash(float a)
        {
            mpb.SetColor("_Emission", new Color(1f, 0.25f, 0.2f, a));
            foreach (var r in rends) if (r && r.sharedMaterial == Vox.Lit) r.SetPropertyBlock(mpb);
        }

        void Update()
        {
            var g = Game.I;
            float dt = Time.deltaTime;
            if (Dead)
            {
                deathT += dt;
                transform.localScale = Vector3.one * Mathf.Max(0.01f, 1f - deathT * 2f);
                transform.position += Vector3.down * dt * 0.6f;
                if (deathT > 0.5f) Destroy(gameObject);
                return;
            }
            if (flashT > 0) { flashT -= dt; SetFlash(Mathf.Clamp01(flashT * 5f)); }
            else if (windT > 0) SetFlash(0.25f + 0.25f * Mathf.Sin(Time.time * 30f));
            else SetFlash(0);

            var p = g.Player;
            if (p == null || p.Dead) { if (anim) anim.move = 0; return; }

            Vector3 to = p.transform.position - transform.position;
            to.y = 0;
            float dist = to.magnitude;
            if (!Aggro && dist < (def.Ranged ? 11f : 9f) && g.Dungeon != null && g.Dungeon.Visible(transform.position, p.transform.position)) Aggro = true;
            if (!Aggro && IsBoss && dist < 14f) Aggro = true;
            if (!Aggro) { if (anim) anim.move = 0; return; }

            cd -= dt;
            if (to.sqrMagnitude > 0.01f)
                transform.rotation = Quaternion.Slerp(transform.rotation, Quaternion.LookRotation(to), 1f - Mathf.Exp(-8f * dt));

            if (IsBoss) BossUpdate(dt, p, dist);

            Vector3 move = Vector3.zero;
            if (windT > 0)
            {
                windT -= dt;
                if (windT <= 0) Strike(p, dist);
            }
            else
            {
                float want = def.Ranged ? def.Range * 0.8f : def.Range * 0.85f;
                if (dist > want) move = to.normalized;
                else if (def.Ranged && dist < def.Range * 0.4f) move = -to.normalized * 0.7f;
                if (dist <= def.Range + Radius && cd <= 0)
                {
                    windT = def.Id == "bomb" ? 0.6f : (IsBoss ? 0.55f : 0.38f);
                    cd = def.Cd;
                    if (anim) { if (def.Ranged) anim.Cast(); else anim.Attack(windT + 0.15f); }
                }
            }

            // separation from other mobs
            foreach (var o in g.Mobs)
            {
                if (o == this || o.Dead) continue;
                var d = transform.position - o.transform.position;
                d.y = 0;
                float min = Radius + o.Radius;
                if (d.sqrMagnitude < min * min && d.sqrMagnitude > 0.0001f) move += d.normalized * 0.6f;
            }

            Vector3 step = move * def.Spd * dt + knock * dt;
            knock = Vector3.Lerp(knock, Vector3.zero, 1f - Mathf.Exp(-8f * dt));
            if (step.sqrMagnitude > 0)
            {
                var np = transform.position + step;
                var dw = g.Dungeon;
                if (dw == null || dw.Walkable(np, Radius)) transform.position = np;
                else if (dw.Walkable(transform.position + new Vector3(step.x, 0, 0), Radius)) transform.position += new Vector3(step.x, 0, 0);
                else if (dw.Walkable(transform.position + new Vector3(0, 0, step.z), Radius)) transform.position += new Vector3(0, 0, step.z);
            }
            if (anim) anim.move = Mathf.Clamp01(move.magnitude);
        }

        void Strike(Player p, float dist)
        {
            if (def.Ranged)
            {
                var from = transform.position + Vector3.up * def.H * 0.6f;
                var dir = (p.transform.position + Vector3.up * 1f - from).normalized;
                Projectile.Spawn(from, dir, 11f, Dmg, false, Vox.C(def.Col), 14f);
                Sfx.Play("enemyShot");
                return;
            }
            if (def.Id == "bomb")
            {
                Fx.Ring(transform.position + Vector3.up * 0.2f, 3f, Vox.C(0xff8a3a));
                if (dist < 3f + Radius) p.Hurt(Dmg, transform.position);
                Hp = 0;
                Die(false);
                return;
            }
            if (dist <= def.Range + Radius + 0.6f)
            {
                p.Hurt(Dmg, transform.position);
                Sfx.Play("hit");
            }
        }

        void BossUpdate(float dt, Player p, float dist)
        {
            if (slamWind > 0)
            {
                slamWind -= dt;
                if (slamWind <= 0)
                {
                    Fx.Ring(transform.position + Vector3.up * 0.2f, 6f, Vox.C(boss.Vein));
                    Game.I.Cam.Shake(0.35f);
                    Sfx.Play("slam");
                    if (dist < 6f) p.Hurt(Dmg * 1.4f, transform.position);
                }
                return;
            }
            slamT -= dt;
            if (slamT <= 0 && dist < 9f)
            {
                slamT = 6.5f;
                slamWind = 1.1f;
                Fx.Telegraph(transform.position + Vector3.up * 0.05f, 6f, 1.1f, Vox.C(boss.Vein));
                anim.Attack(1.2f);
            }
            if (!summoned && Hp < MaxHp * 0.5f && Data.Mobs.TryGetValue(boss.Add, out var add))
            {
                summoned = true;
                Game.I.Hud.Toast(boss.Name + " зовёт подмогу!", new Color(1f, 0.6f, 0.3f));
                for (int i = 0; i < 3; i++)
                {
                    var off = Quaternion.Euler(0, i * 120f, 0) * Vector3.forward * 3f;
                    var pos = transform.position + off;
                    if (Game.I.Dungeon.Walkable(pos, 0.5f)) Spawn(transform.parent, add, pos, floor).Aggro = true;
                }
            }
        }

        public void Hurt(float dmg, Vector3 from)
        {
            if (Dead) return;
            dmg *= 1f - def.Armor;
            Hp -= dmg;
            Aggro = true;
            LastHurt = Time.time;
            flashT = 0.2f;
            var k = transform.position - from;
            k.y = 0;
            if (!IsBoss) knock = k.normalized * 6f;
            Game.I.Hud.Float(transform.position + Vector3.up * (def.H + 0.3f), Mathf.RoundToInt(dmg).ToString(), new Color(1f, 0.95f, 0.6f));
            if (Hp <= 0) Die(true);
        }

        void Die(bool reward)
        {
            if (Dead) return;
            Dead = true;
            Game.I.Mobs.Remove(this);
            var h = Game.I.Hero;
            Sfx.Play(IsBoss ? "bossDie" : "die");
            if (!reward) return;
            h.kills++;
            int gold = Mathf.RoundToInt((IsBoss ? 120 : Random.Range(2, 6)) * (1 + floor * 0.15f));
            int xp = Mathf.RoundToInt((IsBoss ? 220 : def.Hp * 0.35f) * (1 + floor * 0.1f));
            Game.I.AddGold(gold);
            Game.I.AddXp(xp);
            Game.I.Hud.Float(transform.position + Vector3.up * 1.5f, "+" + gold + " з.", new Color(1f, 0.82f, 0.3f));
            if (Random.value < (IsBoss ? 1f : 0.06f))
            {
                h.potions++;
                Game.I.Hud.Toast("Найдено зелье здоровья", new Color(1f, 0.5f, 0.5f));
            }
            if (IsBoss)
            {
                h.bossKills++;
                Game.I.Dungeon?.OnBossDead(this);
            }
            else Game.I.Dungeon?.OnMobDead(this);
        }
    }

    public class Projectile : MonoBehaviour
    {
        Vector3 dir;
        float speed, dmg, life;
        bool friendly;

        public static void Spawn(Vector3 from, Vector3 dir, float speed, float dmg, bool friendly, Color32 col, float range)
        {
            var b = new VoxBuilder();
            b.BoxC(Vector3.zero, new Vector3(0.22f, 0.22f, 0.7f), col, false);
            b.BoxC(Vector3.zero, new Vector3(0.36f, 0.36f, 0.36f), new Color32(col.r, col.g, col.b, 120), false);
            var go = Vox.Make("shot", Game.I.World, b, false, true);
            go.transform.position = from;
            go.transform.rotation = Quaternion.LookRotation(dir);
            var p = go.AddComponent<Projectile>();
            p.dir = dir.normalized;
            p.speed = speed;
            p.dmg = dmg;
            p.friendly = friendly;
            p.life = range / speed;
        }

        void Update()
        {
            float dt = Time.deltaTime;
            life -= dt;
            var step = dir * speed * dt;
            if (life <= 0 || Physics.Raycast(transform.position, dir, step.magnitude + 0.1f, Physics.DefaultRaycastLayers, QueryTriggerInteraction.Ignore))
            {
                Destroy(gameObject);
                return;
            }
            transform.position += step;
            var g = Game.I;
            if (friendly)
            {
                foreach (var m in g.Mobs)
                {
                    if (m.Dead) continue;
                    var c = m.transform.position + Vector3.up * m.def.H * 0.5f;
                    if ((c - transform.position).sqrMagnitude < (m.Radius + 0.45f) * (m.Radius + 0.45f) * 2.2f)
                    {
                        m.Hurt(dmg, transform.position - dir);
                        Sfx.Play("hit");
                        Destroy(gameObject);
                        return;
                    }
                }
            }
            else if (g.Player != null && !g.Player.Dead)
            {
                var c = g.Player.transform.position + Vector3.up * 1f;
                if ((c - transform.position).sqrMagnitude < 0.8f)
                {
                    g.Player.Hurt(dmg, transform.position - dir);
                    Destroy(gameObject);
                }
            }
        }
    }

    /// <summary>Short-lived glowing effects.</summary>
    public class Fx : MonoBehaviour
    {
        float life, max, grow;
        Vector3 baseScale;
        MaterialPropertyBlock mpb;
        Renderer r;

        public static void Ring(Vector3 pos, float radius, Color32 col, float time = 0.35f)
        {
            var go = Vox.Make("ring", Game.I.World, RingMesh(col), false, true);
            go.transform.position = pos;
            var f = go.AddComponent<Fx>();
            f.life = f.max = time;
            f.baseScale = Vector3.one * radius * 0.3f;
            f.grow = radius;
            go.transform.localScale = f.baseScale;
        }

        public static void Telegraph(Vector3 pos, float radius, float time, Color32 col)
        {
            var go = Vox.Make("tele", Game.I.World, RingMesh(new Color32(col.r, col.g, col.b, 140)), false, true);
            go.transform.position = pos;
            go.transform.localScale = Vector3.one * radius;
            var f = go.AddComponent<Fx>();
            f.life = f.max = time;
            f.baseScale = go.transform.localScale;
            f.grow = 0;
        }

        static VoxBuilder RingMesh(Color32 col)
        {
            var b = new VoxBuilder();
            const int n = 24;
            for (int i = 0; i < n; i++)
            {
                float a = i * Mathf.PI * 2 / n;
                var p = new Vector3(Mathf.Cos(a), 0, Mathf.Sin(a));
                b.BoxC(p, new Vector3(0.22f, 0.08f, 0.22f), col, false);
            }
            return b;
        }

        void Awake()
        {
            r = GetComponent<Renderer>();
            mpb = new MaterialPropertyBlock();
        }

        void Update()
        {
            life -= Time.deltaTime;
            float k = 1f - life / max;
            if (grow > 0) transform.localScale = Vector3.one * Mathf.Lerp(grow * 0.3f, grow, Mathf.Sqrt(k));
            mpb.SetColor("_Color", new Color(1, 1, 1, 1f - k * 0.8f));
            r.SetPropertyBlock(mpb);
            if (life <= 0) Destroy(gameObject);
        }
    }
}
