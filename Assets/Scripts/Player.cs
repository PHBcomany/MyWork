using UnityEngine;

namespace Dungeons
{
    /// <summary>Unified input from keyboard/mouse and the on-screen touch controls.</summary>
    public static class Controls
    {
        public static Vector2 TouchMove;            // set by Hud each frame
        public static bool TouchAttack, TouchJump, TouchUse, TouchPotion;
        public static readonly bool[] TouchSkill = new bool[3];
        public static bool UiBlocking;              // a modal is open

        public static Vector2 Move
        {
            get
            {
                if (UiBlocking) return Vector2.zero;
                var v = Vector2.zero;
                if (Input.GetKey(KeyCode.A) || Input.GetKey(KeyCode.LeftArrow)) v.x -= 1;
                if (Input.GetKey(KeyCode.D) || Input.GetKey(KeyCode.RightArrow)) v.x += 1;
                if (Input.GetKey(KeyCode.S) || Input.GetKey(KeyCode.DownArrow)) v.y -= 1;
                if (Input.GetKey(KeyCode.W) || Input.GetKey(KeyCode.UpArrow)) v.y += 1;
                if (TouchMove.sqrMagnitude > v.sqrMagnitude) v = TouchMove;
                return Vector2.ClampMagnitude(v, 1f);
            }
        }

        public static bool Attack => !UiBlocking && (TouchAttack || Input.GetKey(KeyCode.J) || (Input.touchCount == 0 && Input.GetMouseButton(0) && !Hud.PointerOverUi));
        public static bool Jump => !UiBlocking && (TouchJump || Input.GetKeyDown(KeyCode.Space));
        public static bool Use => !UiBlocking && (TouchUse || Input.GetKeyDown(KeyCode.E));
        public static bool Potion => !UiBlocking && (TouchPotion || Input.GetKeyDown(KeyCode.Q));
        public static bool Skill(int i) => !UiBlocking && (TouchSkill[i] || Input.GetKeyDown(KeyCode.Alpha1 + i));

        public static void ClearTaps()
        {
            TouchJump = TouchUse = TouchPotion = false;
            for (int i = 0; i < 3; i++) TouchSkill[i] = false;
        }
    }

    public class Player : MonoBehaviour
    {
        public Hero Hero;
        public ClassDef Cls;
        public float Hp, Mp;
        public bool Dead;
        public readonly float[] Cd = new float[3];
        public float AtkCd;
        public Biped Anim;

        CharacterController cc;
        float vy, dashT, hurtFlash, regenT;
        Vector3 dashDir;

        public void Init(Hero h)
        {
            Hero = h;
            Cls = h.Def;
            Hp = h.hp > 0 ? Mathf.Min(h.hp, h.MaxHp) : h.MaxHp;
            Mp = h.mp >= 0 ? Mathf.Min(h.mp, h.MaxMp) : h.MaxMp;
            gameObject.layer = 2; // Ignore Raycast: shots and camera rays pass through the hero
            cc = gameObject.AddComponent<CharacterController>();
            cc.height = 1.9f;
            cc.radius = 0.4f;
            cc.center = new Vector3(0, 0.95f, 0);
            cc.slopeLimit = 50;
            cc.stepOffset = 0.45f;
            Anim = Models.Humanoid(transform, Look.FromClass(Cls));
        }

        bool InCombatZone => Game.I.View == View.Dungeon;

        void Update()
        {
            if (Dead) return;
            float dt = Time.deltaTime;
            for (int i = 0; i < 3; i++) Cd[i] = Mathf.Max(0, Cd[i] - dt);
            AtkCd = Mathf.Max(0, AtkCd - dt);

            // regen: slow in dungeon, fast in safe places
            regenT += dt;
            if (regenT > 0.5f)
            {
                regenT = 0;
                float safe = InCombatZone ? 0.004f : 0.02f;
                Hp = Mathf.Min(Hero.MaxHp, Hp + Hero.MaxHp * safe * 0.5f);
                Mp = Mathf.Min(Hero.MaxMp, Mp + Hero.MaxMp * (InCombatZone ? 0.012f : 0.03f) * 0.5f);
            }

            // movement relative to camera yaw
            Vector2 mv = Controls.Move;
            float yaw = Game.I.Cam.Yaw;
            var fwd = Quaternion.Euler(0, yaw, 0) * Vector3.forward;
            var right = Quaternion.Euler(0, yaw, 0) * Vector3.right;
            Vector3 dir = fwd * mv.y + right * mv.x;
            float spd = Cls.Spd;
            Vector3 vel = dir * spd;

            if (dashT > 0)
            {
                dashT -= dt;
                vel = dashDir * 16f;
            }
            else if (dir.sqrMagnitude > 0.01f)
            {
                var q = Quaternion.LookRotation(dir, Vector3.up);
                transform.rotation = Quaternion.Slerp(transform.rotation, q, 1f - Mathf.Exp(-14f * dt));
            }

            if (cc.isGrounded)
            {
                vy = -2f;
                if (Controls.Jump) { vy = 7.5f; Sfx.Play("jump"); }
            }
            else vy -= 22f * dt;
            vel.y = vy;
            cc.Move(vel * dt);
            Anim.move = Mathf.Clamp01(new Vector2(vel.x, vel.z).magnitude / spd);

            if (transform.position.y < -20f) { transform.position = new Vector3(transform.position.x, 2, transform.position.z); vy = 0; }

            // interaction
            if (Controls.Use)
            {
                var it = Game.I.Nearest(transform.position);
                if (it != null) it.Act?.Invoke();
            }
            if (Controls.Potion) DrinkPotion();

            if (InCombatZone)
            {
                if (Controls.Attack && AtkCd <= 0) BasicAttack();
                for (int i = 0; i < 3; i++) if (Controls.Skill(i)) UseSkill(i);
            }

            if (hurtFlash > 0) hurtFlash -= dt;
        }

        public void DrinkPotion()
        {
            if (Hero.potions <= 0) { Game.I.Hud.Toast("Нет зелий", Color.gray); return; }
            if (Hp >= Hero.MaxHp) return;
            Hero.potions--;
            Hp = Mathf.Min(Hero.MaxHp, Hp + Hero.MaxHp * 0.45f);
            Game.I.Hud.Float(transform.position + Vector3.up * 2.2f, "+" + Mathf.RoundToInt(Hero.MaxHp * 0.45f), new Color(0.4f, 1f, 0.5f));
            Sfx.Play("heal");
        }

        Mob AutoTarget(float range, float cone)
        {
            Mob best = null;
            float bd = float.MaxValue;
            foreach (var m in Game.I.Mobs)
            {
                if (m.Dead) continue;
                var to = m.transform.position - transform.position;
                to.y = 0;
                float d = to.magnitude;
                if (d > range) continue;
                float ang = Vector3.Angle(transform.forward, to);
                float score = d + ang * 0.05f;
                if (ang <= cone && score < bd) { bd = score; best = m; }
            }
            return best;
        }

        void FaceTarget(Mob m)
        {
            if (m == null) return;
            var to = m.transform.position - transform.position;
            to.y = 0;
            if (to.sqrMagnitude > 0.01f) transform.rotation = Quaternion.LookRotation(to);
        }

        float Damage(float mult) => Hero.Atk * mult * Random.Range(0.9f, 1.1f);

        void BasicAttack()
        {
            if (Cls.Melee)
            {
                AtkCd = 0.55f;
                FaceTarget(AutoTarget(3f, 120f));
                Anim.Attack();
                Sfx.Play("swing");
                MeleeArc(2.4f, 70f, 1f);
            }
            else
            {
                AtkCd = 0.6f;
                var t = AutoTarget(14f, 70f);
                FaceTarget(t);
                Anim.Cast();
                Shoot(t, 1f, Cls.Id == "hunter" ? 0xe8d8b0 : (Cls.Id == "priest" ? 0xffe08a : 0x7ad0ff));
            }
        }

        void MeleeArc(float range, float halfAngle, float mult)
        {
            int hits = 0;
            foreach (var m in Game.I.Mobs.ToArray())
            {
                if (m.Dead) continue;
                var to = m.transform.position - transform.position;
                to.y = 0;
                if (to.magnitude > range + m.Radius) continue;
                if (Vector3.Angle(transform.forward, to) > halfAngle) continue;
                m.Hurt(Damage(mult), transform.position);
                hits++;
            }
            if (hits > 0) { Sfx.Play("hit"); Game.I.Cam.Shake(0.08f); }
        }

        void Nova(float range, float mult, int col)
        {
            Fx.Ring(transform.position + Vector3.up * 0.2f, range, Vox.C(col));
            foreach (var m in Game.I.Mobs.ToArray())
            {
                if (m.Dead) continue;
                if (Vector3.Distance(m.transform.position, transform.position) <= range + m.Radius)
                    m.Hurt(Damage(mult), transform.position);
            }
            Game.I.Cam.Shake(0.15f);
        }

        void Shoot(Mob target, float mult, int col)
        {
            var from = transform.position + Vector3.up * 1.3f + transform.forward * 0.6f;
            Vector3 dir = transform.forward;
            if (target != null) dir = (target.transform.position + Vector3.up * target.def.H * 0.5f - from).normalized;
            Projectile.Spawn(from, dir, 18f, Damage(mult), true, Vox.C(col), 16f);
            Sfx.Play("shoot");
        }

        void UseSkill(int i)
        {
            var s = Cls.Skills[i];
            if (Cd[i] > 0) return;
            if (Mp < s.Mana) { Game.I.Hud.Toast("Мало маны", new Color(0.5f, 0.6f, 1f)); return; }
            Mp -= s.Mana;
            Cd[i] = s.Cd;
            switch (s.Kind)
            {
                case SkillKind.Arc:
                    FaceTarget(AutoTarget(3.5f, 140f));
                    Anim.Attack(0.4f);
                    Fx.Ring(transform.position + transform.forward * 1.2f + Vector3.up * 0.3f, 2.2f, Vox.C(Cls.Trim));
                    MeleeArc(3.4f, 100f, s.Mult);
                    Sfx.Play("swing");
                    break;
                case SkillKind.Dash:
                    var mv = Controls.Move;
                    if (mv.sqrMagnitude > 0.05f)
                        dashDir = Quaternion.Euler(0, Game.I.Cam.Yaw, 0) * new Vector3(mv.x, 0, mv.y).normalized;
                    else dashDir = transform.forward;
                    transform.rotation = Quaternion.LookRotation(dashDir);
                    dashT = 0.22f;
                    if (Cls.Melee) Invoke(nameof(DashHit), 0.2f);
                    Fx.Ring(transform.position + Vector3.up * 0.2f, 1.2f, Vox.C(Cls.Trim));
                    Sfx.Play("dash");
                    break;
                case SkillKind.Nova:
                    Anim.Cast();
                    Nova(4.5f, s.Mult, Cls.Trim);
                    Sfx.Play("nova");
                    break;
                case SkillKind.Bolt:
                    var t = AutoTarget(16f, 80f);
                    FaceTarget(t);
                    Anim.Cast();
                    Shoot(t, s.Mult, Cls.Trim);
                    break;
                case SkillKind.Heal:
                    Anim.Cast();
                    float amt = Hero.MaxHp * s.Mult;
                    Hp = Mathf.Min(Hero.MaxHp, Hp + amt);
                    Fx.Ring(transform.position + Vector3.up * 0.2f, 2f, Vox.C(0x8aff9a));
                    Game.I.Hud.Float(transform.position + Vector3.up * 2.2f, "+" + Mathf.RoundToInt(amt), new Color(0.4f, 1f, 0.5f));
                    Sfx.Play("heal");
                    break;
            }
        }

        void DashHit() { MeleeArc(2.2f, 180f, Cls.Skills[1].Mult); }

        public void Hurt(float dmg, Vector3 from)
        {
            if (Dead || dashT > 0) return;
            dmg *= Hero.DefMul;
            Hp -= dmg;
            hurtFlash = 0.25f;
            Game.I.Hud.Float(transform.position + Vector3.up * 2.2f, "-" + Mathf.RoundToInt(dmg), new Color(1f, 0.35f, 0.3f));
            Game.I.Hud.HurtFlash();
            Game.I.Cam.Shake(0.12f);
            Sfx.Play("hurt");
            if (Hp <= 0)
            {
                Hp = 0;
                Dead = true;
                Anim.transform.localRotation = Quaternion.Euler(-90, 0, 0);
                Anim.transform.localPosition = new Vector3(0, 0.3f, 0);
                Game.I.OnPlayerDied();
            }
        }

        public void Teleport(Vector3 p)
        {
            cc.enabled = false;
            transform.position = p;
            cc.enabled = true;
        }
    }
}
