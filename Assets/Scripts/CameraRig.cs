using UnityEngine;

namespace Dungeons
{
    public class CameraRig : MonoBehaviour
    {
        public static Vector2 TouchLook; // degrees this frame, set by Hud

        public float Yaw, Pitch = 28f, Dist = 8.5f;
        Transform target;
        Vector3 focus;
        float shake;
        bool fixedPose, mouseHeld;
        Vector2 lastMouse;

        public void Follow(Transform t, float yaw)
        {
            target = t;
            Yaw = yaw;
            fixedPose = false;
            focus = t.position + Vector3.up * 1.4f;
            Snap();
        }

        public void SetFixed(Vector3 pos, Vector3 lookAt)
        {
            target = null;
            fixedPose = true;
            transform.position = pos;
            transform.rotation = Quaternion.LookRotation(lookAt - pos);
        }

        public void Shake(float s) { shake = Mathf.Max(shake, s); }

        void Snap()
        {
            var rot = Quaternion.Euler(Pitch, Yaw, 0);
            transform.position = focus - rot * Vector3.forward * Dist;
            transform.rotation = rot;
        }

        void LateUpdate()
        {
            if (fixedPose || target == null) return;
            float dt = Time.deltaTime;
            if (!Controls.UiBlocking)
            {
                Vector2 mp = Input.mousePosition;
                if (Input.touchCount == 0 && Input.GetMouseButton(1) && Input.GetMouseButton(1) == mouseHeld)
                {
                    var md = (mp - lastMouse) * (360f / Mathf.Max(600f, Screen.width));
                    Yaw += md.x;
                    Pitch = Mathf.Clamp(Pitch - md.y * 0.7f, 8f, 70f);
                }
                mouseHeld = Input.GetMouseButton(1);
                lastMouse = mp;
                if (Input.GetKey(KeyCode.Z)) Yaw -= 120f * dt;
                if (Input.GetKey(KeyCode.C)) Yaw += 120f * dt;
                Yaw += TouchLook.x;
                Pitch = Mathf.Clamp(Pitch - TouchLook.y, 8f, 70f);
                float wheel = Input.mouseScrollDelta.y;
                if (Mathf.Abs(wheel) > 0.01f) Dist = Mathf.Clamp(Dist - wheel * 0.8f, 4f, 16f);
            }
            TouchLook = Vector2.zero;

            var want = target.position + Vector3.up * 1.4f;
            focus = Vector3.Lerp(focus, want, 1f - Mathf.Exp(-12f * dt));
            var rot = Quaternion.Euler(Pitch, Yaw, 0);
            float d = Dist;
            // pull in front of walls
            if (Physics.SphereCast(focus, 0.3f, -(rot * Vector3.forward), out var hit, Dist, Physics.DefaultRaycastLayers, QueryTriggerInteraction.Ignore))
                d = Mathf.Max(1.2f, hit.distance - 0.1f);
            transform.position = focus - rot * Vector3.forward * d;
            transform.rotation = rot;
            if (shake > 0)
            {
                transform.position += Random.insideUnitSphere * shake * 0.5f;
                shake = Mathf.Max(0, shake - dt * 1.5f);
            }
        }
    }
}
