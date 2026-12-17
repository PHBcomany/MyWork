using System;
using System.Collections.Generic;
using UnityEngine;

namespace Dungeons
{
    /// <summary>All screen UI (IMGUI) plus the touch controls.</summary>
    [DefaultExecutionOrder(-100)]
    public class Hud : MonoBehaviour
    {
        public struct Btn
        {
            public string Label;
            public Action Act;
            public bool Cancel;
            public Btn(string label, Action act, bool cancel = false) { Label = label; Act = act; Cancel = cancel; }
        }

        class Toastx { public string Text; public Color Col; public float T; }
        class Floater { public Vector3 Pos; public string Text; public Color Col; public float T; }

        public static bool PointerOverUi;

        string modalTitle, modalText;
        Btn[] modalBtns;
        bool modalOpen;
        Vector2 modalScroll;
        readonly List<Toastx> toasts = new List<Toastx>();
        readonly List<Floater> floaters = new List<Floater>();
        float hurtFlash;
        float s = 1f;
        bool touchUi;

        // character screen state
        bool creating;
        string newName = "";
        int newCls;
        int selHero;

        // touch state
        int joyFinger = -1, lookFinger = -1, atkFinger = -1;
        Vector2 joyOrigin, lookLast;
        Rect rJoy, rAtk, rJump, rPot, rUse, rMenu;
        readonly Rect[] rSkill = new Rect[3];
        readonly List<Rect> uiRects = new List<Rect>();

        Texture2D white;
        GUIStyle sBox, sTitle, sText, sBtn, sSmall, sBig, sCenter, sBar, sField;
        bool stylesReady;

        void Awake()
        {
            white = new Texture2D(1, 1);
            white.SetPixel(0, 0, Color.white);
            white.Apply();
            touchUi = Application.isMobilePlatform;
        }

        // ---------------- public api ----------------
        public void Modal(string title, string text, Btn[] btns)
        {
            modalTitle = title;
            modalText = text;
            modalBtns = btns;
            modalOpen = true;
            modalScroll = Vector2.zero;
        }

        public void CloseModal() { modalOpen = false; }

        public void Toast(string text, Color col)
        {
            toasts.Add(new Toastx { Text = text, Col = col, T = 2.6f });
            if (toasts.Count > 4) toasts.RemoveAt(0);
        }

        public void Float(Vector3 pos, string text, Color col)
        {
            floaters.Add(new Floater { Pos = pos + new Vector3(UnityEngine.Random.Range(-0.3f, 0.3f), 0, 0), Text = text, Col = col, T = 0.9f });
            if (floaters.Count > 40) floaters.RemoveAt(0);
        }

        public void HurtFlash() { hurtFlash = 0.35f; }

        // ---------------- touch input ----------------
        void Layout()
        {
            float W = Screen.width, H = Screen.height;
            s = Mathf.Clamp(H / 720f, 0.6f, 3f);
            float r = 78 * s;
            rJoy = new Rect(40 * s, H - 300 * s, 260 * s, 260 * s);
            rAtk = new Rect(W - 60 * s - r * 2, H - 60 * s - r * 2, r * 2, r * 2);
            float sr = 52 * s;
            Vector2 c = rAtk.center;
            for (int i = 0; i < 3; i++)
            {
                float a = Mathf.Deg2Rad * (180f - i * 45f);
                var p = c + new Vector2(Mathf.Cos(a), -Mathf.Sin(a)) * (r + sr + 18 * s);
                rSkill[i] = new Rect(p.x - sr, p.y - sr, sr * 2, sr * 2);
            }
            rJump = new Rect(c.x - r - sr * 2 - 150 * s, H - sr * 2 - 24 * s, sr * 2, sr * 2);
            rPot = new Rect(W - sr * 2 - 24 * s, c.y - r - sr * 2 - 150 * s, sr * 2, sr * 2);
            rUse = new Rect(W * 0.5f - 130 * s, H - 200 * s, 260 * s, 70 * s);
            rMenu = new Rect(W - 120 * s, 16 * s, 104 * s, 56 * s);
        }

        static Vector2 Gui(Vector2 screen) => new Vector2(screen.x, Screen.height - screen.y);

        static bool InCircle(Rect r, Vector2 p) => (p - r.center).sqrMagnitude <= (r.width * 0.5f) * (r.width * 0.5f);

        void Update()
        {
            Layout();
            Controls.UiBlocking = modalOpen;
            Controls.TouchMove = Vector2.zero;
            Controls.TouchAttack = false;
            if (Input.touchCount > 0) touchUi = true;

            var g = Game.I;
            bool play = g != null && g.Player != null && !modalOpen;
            if (!play) { joyFinger = lookFinger = atkFinger = -1; }

            for (int i = 0; i < Input.touchCount && play; i++)
            {
                var t = Input.GetTouch(i);
                var p = Gui(t.position);
                if (t.phase == TouchPhase.Began)
                {
                    if (rMenu.Contains(p)) continue;
                    if (g.View == View.Dungeon && InCircle(rAtk, p)) { atkFinger = t.fingerId; continue; }
                    bool hit = false;
                    if (g.View == View.Dungeon)
                        for (int k = 0; k < 3; k++)
                            if (InCircle(rSkill[k], p)) { Controls.TouchSkill[k] = true; hit = true; }
                    if (hit) continue;
                    if (InCircle(rJump, p)) { Controls.TouchJump = true; continue; }
                    if (g.View == View.Dungeon && InCircle(rPot, p)) { Controls.TouchPotion = true; continue; }
                    if (g.Nearest(g.Player.transform.position) != null && rUse.Contains(p)) { Controls.TouchUse = true; continue; }
                    if (p.x < Screen.width * 0.42f && joyFinger < 0) { joyFinger = t.fingerId; joyOrigin = p; continue; }
                    if (lookFinger < 0) { lookFinger = t.fingerId; lookLast = p; }
                }
                else if (t.phase == TouchPhase.Moved || t.phase == TouchPhase.Stationary)
                {
                    if (t.fingerId == joyFinger)
                    {
                        var d = (p - joyOrigin) / (90 * s);
                        Controls.TouchMove = Vector2.ClampMagnitude(new Vector2(d.x, -d.y), 1f);
                    }
                    else if (t.fingerId == lookFinger)
                    {
                        var d = p - lookLast;
                        lookLast = p;
                        CameraRig.TouchLook += new Vector2(d.x, d.y) * (220f / Screen.width);
                    }
                    else if (t.fingerId == atkFinger) Controls.TouchAttack = true;
                }
                else
                {
                    if (t.fingerId == joyFinger) joyFinger = -1;
                    if (t.fingerId == lookFinger) lookFinger = -1;
                    if (t.fingerId == atkFinger) atkFinger = -1;
                }
            }

            if (play && Input.GetKeyDown(KeyCode.Escape)) OpenMenu();
            else if (modalOpen && Input.GetKeyDown(KeyCode.Escape)) CloseModal();

            float dt = Time.deltaTime;
            for (int i = toasts.Count - 1; i >= 0; i--) { toasts[i].T -= dt; if (toasts[i].T <= 0) toasts.RemoveAt(i); }
            for (int i = floaters.Count - 1; i >= 0; i--) { floaters[i].T -= dt; floaters[i].Pos += Vector3.up * dt * 1.4f; if (floaters[i].T <= 0) floaters.RemoveAt(i); }
            if (hurtFlash > 0) hurtFlash -= dt;
        }

        void LateUpdate() { Controls.ClearTaps(); }

        // ---------------- drawing ----------------
        void Styles()
        {
            if (stylesReady) return;
            stylesReady = true;
            sBox = new GUIStyle(GUI.skin.box) { normal = { background = white, textColor = Color.white } };
            sTitle = new GUIStyle(GUI.skin.label) { fontStyle = FontStyle.Bold, alignment = TextAnchor.UpperCenter, normal = { textColor = new Color(1f, 0.86f, 0.55f) }, wordWrap = true };
            sText = new GUIStyle(GUI.skin.label) { wordWrap = true, normal = { textColor = new Color(0.92f, 0.9f, 0.86f) } };
            sSmall = new GUIStyle(sText);
            sBig = new GUIStyle(GUI.skin.label) { fontStyle = FontStyle.Bold, alignment = TextAnchor.MiddleCenter, normal = { textColor = Color.white } };
            sCenter = new GUIStyle(GUI.skin.label) { alignment = TextAnchor.MiddleCenter, fontStyle = FontStyle.Bold, normal = { textColor = Color.white } };
            sBar = new GUIStyle(GUI.skin.label) { alignment = TextAnchor.MiddleCenter, fontStyle = FontStyle.Bold, normal = { textColor = Color.white } };
            sBtn = new GUIStyle(GUI.skin.button) { fontStyle = FontStyle.Bold, wordWrap = true };
            sBtn.normal.background = Tex(new Color(0.24f, 0.2f, 0.3f, 0.96f));
            sBtn.hover.background = Tex(new Color(0.36f, 0.28f, 0.46f, 1f));
            sBtn.active.background = Tex(new Color(0.5f, 0.38f, 0.62f, 1f));
            sBtn.normal.textColor = sBtn.hover.textColor = sBtn.active.textColor = new Color(1f, 0.93f, 0.8f);
            sField = new GUIStyle(GUI.skin.textField);
            sField.normal.background = Tex(new Color(0.1f, 0.08f, 0.14f, 1f));
            sField.focused.background = Tex(new Color(0.16f, 0.12f, 0.22f, 1f));
            sField.normal.textColor = sField.focused.textColor = Color.white;
        }

        static Texture2D Tex(Color c)
        {
            var t = new Texture2D(1, 1);
            t.SetPixel(0, 0, c);
            t.Apply();
            return t;
        }

        void Fonts()
        {
            int f = Mathf.RoundToInt(22 * s);
            sText.fontSize = f;
            sSmall.fontSize = Mathf.RoundToInt(18 * s);
            sTitle.fontSize = Mathf.RoundToInt(32 * s);
            sBig.fontSize = Mathf.RoundToInt(40 * s);
            sCenter.fontSize = f;
            sBar.fontSize = Mathf.RoundToInt(17 * s);
            sBtn.fontSize = f;
            sField.fontSize = Mathf.RoundToInt(26 * s);
        }

        void Fill(Rect r, Color c)
        {
            var old = GUI.color;
            GUI.color = c;
            GUI.DrawTexture(r, white);
            GUI.color = old;
        }

        void Panel(Rect r, float a = 0.82f)
        {
            Fill(r, new Color(0.07f, 0.05f, 0.1f, a));
            Fill(new Rect(r.x, r.y, r.width, 2 * s), new Color(0.85f, 0.65f, 0.35f, 0.7f));
            uiRects.Add(r);
        }

        void Bar(Rect r, float k, Color c, string label)
        {
            Fill(r, new Color(0, 0, 0, 0.6f));
            Fill(new Rect(r.x + 2, r.y + 2, (r.width - 4) * Mathf.Clamp01(k), r.height - 4), c);
            if (!string.IsNullOrEmpty(label)) Shadowed(r, label, sBar);
        }

        void Shadowed(Rect r, string text, GUIStyle st)
        {
            var c = st.normal.textColor;
            st.normal.textColor = new Color(0, 0, 0, 0.8f);
            GUI.Label(new Rect(r.x + 1.5f * s, r.y + 1.5f * s, r.width, r.height), text, st);
            st.normal.textColor = c;
            GUI.Label(r, text, st);
        }

        void Circle(Rect r, Color c, string label, float cdK = 0)
        {
            // squarish rounded look from stacked rects (keeps the build free of texture assets)
            float w = r.width;
            Fill(new Rect(r.x + w * 0.15f, r.y, w * 0.7f, w), c);
            Fill(new Rect(r.x, r.y + w * 0.15f, w, w * 0.7f), c);
            Fill(new Rect(r.x + w * 0.05f, r.y + w * 0.05f, w * 0.9f, w * 0.9f), c);
            if (cdK > 0) Fill(new Rect(r.x + w * 0.05f, r.y + w * 0.05f + w * 0.9f * (1 - cdK), w * 0.9f, w * 0.9f * cdK), new Color(0, 0, 0, 0.55f));
            Shadowed(r, label, sCenter);
        }

        void OnGUI()
        {
            Styles();
            Layout();
            Fonts();
            if (Event.current.type == EventType.Layout) uiRects.Clear();
            var g = Game.I;
            if (g == null) return;

            if (g.View == View.Chars) DrawChars(g);
            else if (g.Player != null) DrawGame(g);

            DrawFloaters();
            DrawToasts();
            if (hurtFlash > 0) Fill(new Rect(0, 0, Screen.width, Screen.height), new Color(0.8f, 0.05f, 0.05f, hurtFlash * 0.6f));
            if (modalOpen) DrawModal();

            Vector2 mp = Gui(Input.mousePosition);
            PointerOverUi = modalOpen;
            foreach (var r in uiRects) if (r.Contains(mp)) PointerOverUi = true;
        }

        void DrawModal()
        {
            float W = Screen.width, H = Screen.height;
            Fill(new Rect(0, 0, W, H), new Color(0, 0, 0, 0.55f));
            float w = Mathf.Min(W - 40 * s, 760 * s);
            float bh = 64 * s;
            int n = modalBtns?.Length ?? 0;
            float textH = sText.CalcHeight(new GUIContent(modalText ?? ""), w - 60 * s);
            float h = Mathf.Min(H - 40 * s, 110 * s + textH + n * (bh + 10 * s) + 20 * s);
            var r = new Rect((W - w) / 2, (H - h) / 2, w, h);
            Panel(r, 0.96f);
            GUI.Label(new Rect(r.x + 20 * s, r.y + 20 * s, w - 40 * s, 50 * s), modalTitle, sTitle);
            var view = new Rect(r.x + 30 * s, r.y + 80 * s, w - 60 * s, h - 100 * s);
            float inner = textH + n * (bh + 10 * s) + 10 * s;
            modalScroll = GUI.BeginScrollView(view, modalScroll, new Rect(0, 0, view.width - 20 * s, inner));
            GUI.Label(new Rect(0, 0, view.width - 20 * s, textH), modalText, sText);
            float y = textH + 10 * s;
            for (int i = 0; i < n; i++)
            {
                var b = modalBtns[i];
                if (GUI.Button(new Rect(0, y, view.width - 20 * s, bh), b.Label, sBtn))
                {
                    Sfx.Play("click");
                    modalOpen = false;
                    b.Act?.Invoke();
                }
                y += bh + 10 * s;
            }
            GUI.EndScrollView();
        }

        void DrawToasts()
        {
            float y = Screen.height * 0.2f;
            foreach (var t in toasts)
            {
                var c = t.Col;
                c.a = Mathf.Clamp01(t.T * 2);
                var st = sCenter;
                var old = st.normal.textColor;
                st.normal.textColor = c;
                Shadowed(new Rect(0, y, Screen.width, 40 * s), t.Text, st);
                st.normal.textColor = old;
                y += 40 * s;
            }
        }

        void DrawFloaters()
        {
            var cam = Camera.main;
            if (cam == null) return;
            foreach (var f in floaters)
            {
                var sp = cam.WorldToScreenPoint(f.Pos);
                if (sp.z < 0) continue;
                var p = Gui(sp);
                var old = sCenter.normal.textColor;
                var c = f.Col;
                c.a = Mathf.Clamp01(f.T * 2.5f);
                sCenter.normal.textColor = c;
                Shadowed(new Rect(p.x - 100 * s, p.y - 20 * s, 200 * s, 40 * s), f.Text, sCenter);
                sCenter.normal.textColor = old;
            }
        }

        // ---------------- in-game hud ----------------
        void DrawGame(Game g)
        {
            var h = g.Hero;
            var p = g.Player;
            float W = Screen.width, H = Screen.height;

            // hero frame
            var fr = new Rect(16 * s, 16 * s, 380 * s, 150 * s);
            Panel(fr);
            GUI.Label(new Rect(fr.x + 14 * s, fr.y + 8 * s, fr.width, 30 * s), h.name + "  ·  " + h.Def.Name + "  ·  ур. " + h.lv, sText);
            Bar(new Rect(fr.x + 14 * s, fr.y + 44 * s, fr.width - 28 * s, 28 * s), p.Hp / h.MaxHp, new Color(0.78f, 0.18f, 0.18f), Mathf.CeilToInt(p.Hp) + " / " + Mathf.CeilToInt(h.MaxHp));
            Bar(new Rect(fr.x + 14 * s, fr.y + 76 * s, fr.width - 28 * s, 22 * s), p.Mp / h.MaxMp, new Color(0.25f, 0.42f, 0.9f), Mathf.CeilToInt(p.Mp) + " / " + Mathf.CeilToInt(h.MaxMp));
            Bar(new Rect(fr.x + 14 * s, fr.y + 102 * s, fr.width - 28 * s, 14 * s), h.xp / (float)Data.XpToNext(h.lv), new Color(0.85f, 0.7f, 0.25f), "");
            GUI.Label(new Rect(fr.x + 14 * s, fr.y + 118 * s, fr.width, 30 * s), "Золото: " + h.gold + "    Зелья: " + h.potions, sSmall);

            // location
            string loc = g.View == View.Home ? "Дом" : g.View == View.City ? "Город Сумеречный Брод" :
                g.Dungeon != null ? g.Dungeon.Biome.Name + " · этаж " + g.Dungeon.Floor + (g.Dungeon.Floor % 10 == 0 ? " · босс" : "") : "";
            Shadowed(new Rect(0, 14 * s, W, 40 * s), loc, sCenter);
            if (g.Dungeon != null)
                Shadowed(new Rect(0, 46 * s, W, 30 * s), "Врагов осталось: " + g.Mobs.Count, sCenter);

            // menu button
            if (GUI.Button(rMenu, "Меню", sBtn)) OpenMenu();
            uiRects.Add(rMenu);

            // boss bar
            Mob boss = null;
            foreach (var m in g.Mobs) if (m.IsBoss && m.Aggro) boss = m;
            if (boss != null)
            {
                var br = new Rect(W * 0.25f, 84 * s, W * 0.5f, 30 * s);
                Shadowed(new Rect(br.x, br.y - 4 * s, br.width, 30 * s), "", sCenter);
                Bar(br, boss.Hp / boss.MaxHp, new Color(0.7f, 0.15f, 0.4f), boss.Title);
            }

            // mob bars
            var cam = Camera.main;
            foreach (var m in g.Mobs)
            {
                if (m.IsBoss || Time.time - m.LastHurt > 4f) continue;
                var sp = cam.WorldToScreenPoint(m.transform.position + Vector3.up * (m.def.H + 0.4f));
                if (sp.z < 0) continue;
                var q = Gui(sp);
                Bar(new Rect(q.x - 40 * s, q.y - 6 * s, 80 * s, 10 * s), m.Hp / m.MaxHp, new Color(0.85f, 0.25f, 0.2f), "");
            }

            // interaction prompt
            var it = g.Nearest(p.transform.position);
            if (it != null && !modalOpen)
            {
                Panel(rUse, 0.85f);
                Shadowed(rUse, touchUi ? it.Label : "[E]  " + it.Label, sCenter);
                if (!touchUi && GUI.Button(rUse, "", GUIStyle.none)) it.Act?.Invoke();
            }

            if (touchUi) DrawTouch(g);
            else
            {
                string hint = g.View == View.Dungeon
                    ? "WASD ход · ЛКМ/J атака · 1 2 3 умения · Q зелье · Пробел прыжок · ПКМ поворот камеры · Esc меню"
                    : "WASD ход · E действие · Пробел прыжок · ПКМ поворот камеры · Esc меню";
                Shadowed(new Rect(0, H - 36 * s, W, 30 * s), hint, sSmall);
                if (g.View == View.Dungeon) DrawSkillBar(g);
            }
        }

        void DrawSkillBar(Game g)
        {
            var p = g.Player;
            float W = Screen.width, H = Screen.height;
            float bw = 150 * s, bh = 64 * s;
            float x0 = W / 2 - (bw * 4 + 30 * s) / 2;
            for (int i = 0; i < 3; i++)
            {
                var sk = p.Cls.Skills[i];
                var r = new Rect(x0 + i * (bw + 10 * s), H - 110 * s, bw, bh);
                Panel(r, 0.85f);
                float k = p.Cd[i] / sk.Cd;
                if (k > 0) Fill(new Rect(r.x, r.y + r.height * (1 - k), r.width, r.height * k), new Color(0, 0, 0, 0.55f));
                GUI.Label(new Rect(r.x + 6 * s, r.y + 2 * s, r.width - 8 * s, r.height), (i + 1) + "  " + sk.Name, sSmall);
            }
            var pr = new Rect(x0 + 3 * (bw + 10 * s), H - 110 * s, bw, bh);
            Panel(pr, 0.85f);
            GUI.Label(new Rect(pr.x + 6 * s, pr.y + 2 * s, pr.width, pr.height), "Q  Зелье ×" + g.Hero.potions, sSmall);
        }

        void DrawTouch(Game g)
        {
            var p = g.Player;
            // joystick
            var jc = joyFinger >= 0 ? joyOrigin : rJoy.center;
            Circle(new Rect(jc.x - 90 * s, jc.y - 90 * s, 180 * s, 180 * s), new Color(1, 1, 1, 0.12f), "");
            var knob = jc + new Vector2(Controls.TouchMove.x, -Controls.TouchMove.y) * 90 * s;
            Circle(new Rect(knob.x - 40 * s, knob.y - 40 * s, 80 * s, 80 * s), new Color(1, 1, 1, 0.3f), "");

            Circle(rJump, new Color(0.3f, 0.3f, 0.45f, 0.55f), "Прыжок");
            if (g.View != View.Dungeon) return;
            Circle(rAtk, new Color(0.65f, 0.2f, 0.2f, atkFinger >= 0 ? 0.85f : 0.6f), "Атака");
            for (int i = 0; i < 3; i++)
            {
                var sk = p.Cls.Skills[i];
                Circle(rSkill[i], new Color(0.3f, 0.25f, 0.5f, 0.6f), (i + 1).ToString(), p.Cd[i] / sk.Cd);
            }
            Circle(rPot, new Color(0.6f, 0.15f, 0.3f, 0.6f), "Зелье\n" + g.Hero.potions);
        }

        public void OpenMenu()
        {
            var g = Game.I;
            var list = new List<Btn> { new Btn("Продолжить", null, true) };
            if (g.View == View.Dungeon) list.Add(new Btn("Вернуться в город", () => g.Go(View.City)));
            if (g.View == View.City) list.Add(new Btn("Домой", () => g.Go(View.Home)));
            if (g.View == View.Home) list.Add(new Btn("В город", () => g.Go(View.City)));
            list.Add(new Btn("Настройки", OpenSettings));
            list.Add(new Btn("Сменить героя", () => g.Go(View.Chars)));
            if (!Application.isMobilePlatform) list.Add(new Btn("Выйти из игры", () => { g.Persist(); Application.Quit(); }));
            var h = g.Hero;
            Modal("Меню", h.name + ", " + h.Def.Name + " " + h.lv + " ур.\nЛучший этаж: " + h.floorMax + " · Убито врагов: " + h.kills + " · Боссов: " + h.bossKills, list.ToArray());
        }

        void OpenSettings()
        {
            var g = Game.I;
            var sv = g.Save;
            Modal("Настройки", "Тени: " + (sv.shadows ? "вкл" : "выкл") + "\nГромкость: " + Mathf.RoundToInt(sv.volume * 100) + "%", new[]
            {
                new Btn(sv.shadows ? "Выключить тени" : "Включить тени", () => { sv.shadows = !sv.shadows; g.ApplySettings(); g.Persist(); OpenSettings(); }),
                new Btn("Громкость +", () => { sv.volume = Mathf.Min(1, sv.volume + 0.1f); g.ApplySettings(); OpenSettings(); }),
                new Btn("Громкость −", () => { sv.volume = Mathf.Max(0, sv.volume - 0.1f); g.ApplySettings(); OpenSettings(); }),
                new Btn("Назад", OpenMenu),
            });
        }

        // ---------------- hero select ----------------
        void DrawChars(Game g)
        {
            float W = Screen.width, H = Screen.height;
            var sv = g.Save;
            Shadowed(new Rect(0, 18 * s, W, 60 * s), "ДАНЖЕНС", sBig);

            if (sv.heroes.Count == 0) creating = true;
            var left = new Rect(24 * s, 100 * s, Mathf.Min(520 * s, W * 0.42f), H - 130 * s);
            Panel(left);
            var inner = new Rect(left.x + 20 * s, left.y + 16 * s, left.width - 40 * s, left.height - 32 * s);

            if (!creating)
            {
                selHero = Mathf.Clamp(selHero, 0, sv.heroes.Count - 1);
                CharsStage.Show(sv.heroes[selHero].cls);
                GUI.Label(new Rect(inner.x, inner.y, inner.width, 40 * s), "Ваши герои", sTitle);
                float y = inner.y + 54 * s;
                for (int i = 0; i < sv.heroes.Count; i++)
                {
                    var h = sv.heroes[i];
                    var r = new Rect(inner.x, y, inner.width, 62 * s);
                    if (i == selHero) Fill(r, new Color(0.85f, 0.65f, 0.35f, 0.35f));
                    if (GUI.Button(r, h.name + "  —  " + h.Def.Name + ", " + h.lv + " ур.", sBtn)) { selHero = i; Sfx.Play("click"); }
                    y += 70 * s;
                }
                float by = inner.yMax - 3 * 70 * s;
                if (GUI.Button(new Rect(inner.x, by, inner.width, 62 * s), "Играть", sBtn))
                {
                    sv.cur = selHero;
                    g.Go(View.Home);
                }
                if (GUI.Button(new Rect(inner.x, by + 70 * s, inner.width, 62 * s), "Новый герой", sBtn)) { creating = true; newName = ""; }
                if (GUI.Button(new Rect(inner.x, by + 140 * s, inner.width, 62 * s), "Удалить героя", sBtn))
                {
                    var h = sv.heroes[selHero];
                    int idx = selHero;
                    Modal("Удалить героя?", h.name + " будет удалён навсегда.", new[]
                    {
                        new Btn("Удалить", () => { sv.heroes.RemoveAt(idx); sv.cur = -1; selHero = 0; g.Persist(); }),
                        new Btn("Отмена", null, true),
                    });
                }
            }
            else
            {
                var c = Data.Classes[newCls];
                CharsStage.Show(c.Id);
                GUI.Label(new Rect(inner.x, inner.y, inner.width, 40 * s), "Новый герой", sTitle);
                float y = inner.y + 54 * s;
                GUI.Label(new Rect(inner.x, y, inner.width, 30 * s), "Имя:", sText);
                newName = GUI.TextField(new Rect(inner.x, y + 32 * s, inner.width, 48 * s), newName, 16, sField);
                y += 96 * s;
                float bw = (inner.width - 10 * s) / 2;
                for (int i = 0; i < Data.Classes.Length; i++)
                {
                    var r = new Rect(inner.x + (i % 2) * (bw + 10 * s), y + (i / 2) * 60 * s, bw, 52 * s);
                    if (i == newCls) Fill(new Rect(r.x - 3, r.y - 3, r.width + 6, r.height + 6), new Color(0.85f, 0.65f, 0.35f, 0.8f));
                    if (GUI.Button(r, Data.Classes[i].Name, sBtn)) { newCls = i; Sfx.Play("click"); }
                }
                y += 3 * 60 * s + 6 * s;
                GUI.Label(new Rect(inner.x, y, inner.width, 30 * s), c.Role, sTitle);
                GUI.Label(new Rect(inner.x, y + 40 * s, inner.width, 120 * s), c.Desc, sSmall);
                float by = inner.yMax - (sv.heroes.Count > 0 ? 2 : 1) * 70 * s;
                if (GUI.Button(new Rect(inner.x, by, inner.width, 62 * s), "Создать и играть", sBtn))
                {
                    var name = string.IsNullOrWhiteSpace(newName) ? c.Name : newName.Trim();
                    sv.heroes.Add(new Hero { name = name, cls = c.Id });
                    sv.cur = sv.heroes.Count - 1;
                    selHero = sv.cur;
                    creating = false;
                    g.Go(View.Home);
                }
                if (sv.heroes.Count > 0 && GUI.Button(new Rect(inner.x, by + 70 * s, inner.width, 62 * s), "Назад", sBtn)) creating = false;
            }
        }
    }
}
