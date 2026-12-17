using System.Collections.Generic;
using UnityEngine;

namespace Dungeons
{
    /// <summary>Small synthesized sound set, generated at start so the build needs no audio files.</summary>
    public static class Sfx
    {
        static readonly Dictionary<string, AudioClip> clips = new Dictionary<string, AudioClip>();
        static AudioSource src;
        static readonly Dictionary<string, float> lastPlay = new Dictionary<string, float>();
        const int Rate = 22050;

        public static void Init(GameObject host)
        {
            src = host.AddComponent<AudioSource>();
            src.playOnAwake = false;
            src.spatialBlend = 0;
            Make("swing", 0.16f, (t, k) => Noise() * Env(k, 0.02f) * 0.5f * (1 - k));
            Make("hit", 0.14f, (t, k) => (Noise() * 0.6f + Sq(t, 120 - 60 * k) * 0.4f) * Env(k, 0.005f) * 0.7f);
            Make("hurt", 0.22f, (t, k) => Sq(t, 220 - 120 * k) * Env(k, 0.01f) * 0.35f);
            Make("shoot", 0.18f, (t, k) => Sin(t, 900 - 600 * k) * Env(k, 0.005f) * 0.35f);
            Make("enemyShot", 0.2f, (t, k) => Sin(t, 420 - 200 * k) * Env(k, 0.005f) * 0.3f);
            Make("nova", 0.5f, (t, k) => (Sin(t, 180 + 300 * k) * 0.5f + Noise() * 0.3f) * Env(k, 0.02f) * 0.5f);
            Make("dash", 0.22f, (t, k) => Noise() * Env(k, 0.05f) * 0.4f);
            Make("heal", 0.6f, (t, k) => (Sin(t, 523) + Sin(t, 659) * (k > 0.3f ? 1 : 0) + Sin(t, 784) * (k > 0.6f ? 1 : 0)) * Env(k, 0.02f) * 0.18f);
            Make("level", 0.9f, (t, k) => (Sin(t, 392 + 392 * Mathf.Floor(k * 4) / 4)) * Env(k, 0.02f) * 0.3f);
            Make("die", 0.3f, (t, k) => (Sq(t, 160 - 100 * k) * 0.3f + Noise() * 0.3f) * Env(k, 0.01f) * 0.5f);
            Make("bossDie", 1.2f, (t, k) => (Sq(t, 80 - 50 * k) * 0.4f + Noise() * 0.4f) * Env(k, 0.01f) * 0.6f);
            Make("slam", 0.6f, (t, k) => (Sin(t, 55) * 0.7f + Noise() * 0.5f) * Env(k, 0.005f) * 0.8f);
            Make("jump", 0.12f, (t, k) => Sin(t, 300 + 400 * k) * Env(k, 0.01f) * 0.2f);
            Make("portal", 0.8f, (t, k) => (Sin(t, 300 + 500 * k) * 0.3f + Sin(t, 450 + 700 * k) * 0.2f) * Env(k, 0.05f));
            Make("coin", 0.25f, (t, k) => Sin(t, k < 0.3f ? 988 : 1319) * Env(k, 0.005f) * 0.3f);
            Make("click", 0.05f, (t, k) => Sin(t, 1200) * (1 - k) * 0.2f);
        }

        static float Sin(float t, float f) => Mathf.Sin(2 * Mathf.PI * f * t);
        static float Sq(float t, float f) => Mathf.Sign(Mathf.Sin(2 * Mathf.PI * f * t));
        static float Noise() => Random.Range(-1f, 1f);
        static float Env(float k, float attack) => Mathf.Min(1f, k / Mathf.Max(0.0001f, attack)) * (1f - k);

        delegate float Gen(float t, float k);

        static void Make(string name, float len, Gen gen)
        {
            int n = Mathf.CeilToInt(len * Rate);
            var data = new float[n];
            for (int i = 0; i < n; i++)
            {
                float t = i / (float)Rate;
                data[i] = Mathf.Clamp(gen(t, i / (float)n), -1f, 1f);
            }
            var c = AudioClip.Create(name, n, 1, Rate, false);
            c.SetData(data, 0);
            clips[name] = c;
        }

        public static void Play(string name, float vol = 1f)
        {
            if (src == null || !clips.TryGetValue(name, out var c)) return;
            float now = Time.unscaledTime;
            if (lastPlay.TryGetValue(name, out var t) && now - t < 0.05f) return;
            lastPlay[name] = now;
            src.pitch = Random.Range(0.94f, 1.06f);
            src.PlayOneShot(c, vol);
        }
    }
}
