using System.Collections.Generic;
using UnityEngine;
using UnityEngine.Rendering;

namespace Dungeons
{
    /// <summary>Collects axis-aligned boxes with vertex colours and bakes them into one mesh.</summary>
    public class VoxBuilder
    {
        readonly List<Vector3> verts = new List<Vector3>();
        readonly List<Vector3> norms = new List<Vector3>();
        readonly List<Color32> cols = new List<Color32>();
        readonly List<int> tris = new List<int>();

        public int VertexCount => verts.Count;

        static readonly Vector3[] FaceN =
        {
            Vector3.right, Vector3.left, Vector3.up, Vector3.down, Vector3.forward, Vector3.back
        };

        // Corner order per face, counter-clockwise when looking at the face from outside.
        static readonly int[][] FaceC =
        {
            new[] { 1, 5, 7, 3 }, // +x
            new[] { 4, 0, 2, 6 }, // -x
            new[] { 2, 3, 7, 6 }, // +y
            new[] { 4, 5, 1, 0 }, // -y
            new[] { 5, 4, 6, 7 }, // +z
            new[] { 0, 1, 3, 2 }, // -z
        };

        // Face shading baked into colour so the voxel look survives flat lighting.
        static readonly float[] FaceShade = { 0.9f, 0.82f, 1f, 0.6f, 0.95f, 0.78f };

        readonly Vector3[] corner = new Vector3[8];

        /// <summary>Adds a box by minimum corner and size.</summary>
        public VoxBuilder Box(Vector3 min, Vector3 size, Color32 c, bool shade = true, int skipFaces = 0)
        {
            Vector3 max = min + size;
            for (int i = 0; i < 8; i++)
                corner[i] = new Vector3((i & 1) == 0 ? min.x : max.x, (i & 2) == 0 ? min.y : max.y, (i & 4) == 0 ? min.z : max.z);
            for (int f = 0; f < 6; f++)
            {
                if ((skipFaces & (1 << f)) != 0) continue;
                int b = verts.Count;
                float s = shade ? FaceShade[f] : 1f;
                var fc = new Color32((byte)(c.r * s), (byte)(c.g * s), (byte)(c.b * s), c.a);
                for (int k = 0; k < 4; k++)
                {
                    verts.Add(corner[FaceC[f][k]]);
                    norms.Add(FaceN[f]);
                    cols.Add(fc);
                }
                tris.Add(b); tris.Add(b + 2); tris.Add(b + 1);
                tris.Add(b); tris.Add(b + 3); tris.Add(b + 2);
            }
            return this;
        }

        /// <summary>Adds a box by centre and size.</summary>
        public VoxBuilder BoxC(Vector3 center, Vector3 size, Color32 c, bool shade = true)
        {
            return Box(center - size * 0.5f, size, c, shade);
        }

        public Mesh Build(string name = "vox")
        {
            var m = new Mesh { name = name };
            if (verts.Count > 65000) m.indexFormat = IndexFormat.UInt32;
            m.SetVertices(verts);
            m.SetNormals(norms);
            m.SetColors(cols);
            m.SetTriangles(tris, 0);
            m.RecalculateBounds();
            return m;
        }
    }

    public static class Vox
    {
        static Material lit, glow;

        public static Material Lit
        {
            get
            {
                if (lit == null) lit = new Material(Shader.Find("Dungeons/VoxelLit")) { name = "VoxelLit", enableInstancing = true };
                return lit;
            }
        }

        public static Material Glow
        {
            get
            {
                if (glow == null) glow = new Material(Shader.Find("Dungeons/VoxelGlow")) { name = "VoxelGlow" };
                return glow;
            }
        }

        public static Color32 C(int hex, byte a = 255)
        {
            return new Color32((byte)((hex >> 16) & 255), (byte)((hex >> 8) & 255), (byte)(hex & 255), a);
        }

        /// <summary>Random brightness jitter for a hand-placed voxel look.</summary>
        public static Color32 Vary(Color32 c, float amount = 0.08f)
        {
            float k = 1f + Random.Range(-amount, amount);
            return new Color32((byte)Mathf.Clamp(c.r * k, 0, 255), (byte)Mathf.Clamp(c.g * k, 0, 255), (byte)Mathf.Clamp(c.b * k, 0, 255), c.a);
        }

        public static Color32 Mul(Color32 c, float k)
        {
            return new Color32((byte)Mathf.Clamp(c.r * k, 0, 255), (byte)Mathf.Clamp(c.g * k, 0, 255), (byte)Mathf.Clamp(c.b * k, 0, 255), c.a);
        }

        public static GameObject Make(string name, Transform parent, VoxBuilder b, bool collider = false, bool glowMat = false, bool shadows = true)
        {
            var go = new GameObject(name);
            go.transform.SetParent(parent, false);
            var mf = go.AddComponent<MeshFilter>();
            mf.sharedMesh = b.Build(name);
            var mr = go.AddComponent<MeshRenderer>();
            mr.sharedMaterial = glowMat ? Glow : Lit;
            mr.shadowCastingMode = (shadows && !glowMat) ? ShadowCastingMode.On : ShadowCastingMode.Off;
            mr.receiveShadows = !glowMat;
            if (collider) go.AddComponent<MeshCollider>().sharedMesh = mf.sharedMesh;
            return go;
        }

        public static GameObject Pivot(string name, Transform parent, Vector3 localPos)
        {
            var go = new GameObject(name);
            go.transform.SetParent(parent, false);
            go.transform.localPosition = localPos;
            return go;
        }

        public static void Destroy(Object o)
        {
            if (o == null) return;
            if (Application.isPlaying) Object.Destroy(o); else Object.DestroyImmediate(o);
        }
    }
}
