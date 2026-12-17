Shader "Dungeons/VoxelLit"
{
    Properties
    {
        _Color ("Tint", Color) = (1,1,1,1)
        _Emission ("Emission (rgb add, a = self glow)", Color) = (0,0,0,0)
    }
    SubShader
    {
        Tags { "RenderType"="Opaque" }
        LOD 200
        CGPROGRAM
        #pragma surface surf Lambert fullforwardshadows vertex:vert
        #pragma target 3.0
        fixed4 _Color;
        fixed4 _Emission;
        struct Input { float4 vcol; };
        void vert (inout appdata_full v, out Input o)
        {
            UNITY_INITIALIZE_OUTPUT(Input, o);
            o.vcol = v.color;
        }
        void surf (Input IN, inout SurfaceOutput o)
        {
            fixed3 c = IN.vcol.rgb * _Color.rgb;
            o.Albedo = c;
            o.Emission = _Emission.rgb + c * _Emission.a;
            o.Alpha = 1;
        }
        ENDCG
    }
    FallBack "Diffuse"
}
