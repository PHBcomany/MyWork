using System;
using System.IO;
using UnityEditor;
using UnityEditor.Build;
using UnityEditor.Build.Reporting;
using UnityEditor.SceneManagement;
using UnityEngine;

namespace Dungeons.EditorTools
{
    /// <summary>
    /// Builds the game without any hand-made scene: the scene is created empty and the game
    /// bootstraps itself from code (Game.Boot). Called by CI through -executeMethod.
    /// </summary>
    public static class BuildScript
    {
        const string ScenePath = "Assets/Scenes/Main.unity";

        [MenuItem("Dungeons/Prepare project")]
        public static void Prepare()
        {
            EnsureScene();
            Configure();
            AssetDatabase.SaveAssets();
        }

        [MenuItem("Dungeons/Build for current target")]
        public static void Build()
        {
            Prepare();
            var target = EditorUserBuildSettings.activeBuildTarget;
            string path = Arg("-customBuildPath");
            if (string.IsNullOrEmpty(path))
                path = target == BuildTarget.Android ? "Builds/Android/Dungeons.apk" : "Builds/Windows/Dungeons.exe";
            Directory.CreateDirectory(Path.GetDirectoryName(Path.GetFullPath(path)));

            if (target == BuildTarget.Android) EditorUserBuildSettings.buildAppBundle = false;

            var opts = new BuildPlayerOptions
            {
                scenes = new[] { ScenePath },
                locationPathName = path,
                target = target,
                options = BuildOptions.None,
            };
            var report = BuildPipeline.BuildPlayer(opts);
            var sum = report.summary;
            Debug.Log($"[Dungeons] Build {sum.result}: {sum.outputPath}, {sum.totalSize / (1024 * 1024)} MB, {sum.totalErrors} errors");
            if (sum.result != BuildResult.Succeeded)
                throw new Exception("Build failed: " + sum.result);
        }

        static string Arg(string name)
        {
            var args = Environment.GetCommandLineArgs();
            for (int i = 0; i < args.Length - 1; i++)
                if (args[i] == name) return args[i + 1];
            return null;
        }

        static void EnsureScene()
        {
            if (!File.Exists(ScenePath))
            {
                Directory.CreateDirectory("Assets/Scenes");
                var scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);
                EditorSceneManager.SaveScene(scene, ScenePath);
                AssetDatabase.Refresh();
            }
            EditorBuildSettings.scenes = new[] { new EditorBuildSettingsScene(ScenePath, true) };
        }

        static void Configure()
        {
            PlayerSettings.companyName = "PHBcompany";
            PlayerSettings.productName = "Dungeons";
            PlayerSettings.bundleVersion = "0.1." + (Arg("-androidVersionCode") ?? "0");
            PlayerSettings.colorSpace = ColorSpace.Gamma;
            PlayerSettings.defaultInterfaceOrientation = UIOrientation.AutoRotation;
            PlayerSettings.allowedAutorotateToPortrait = false;
            PlayerSettings.allowedAutorotateToPortraitUpsideDown = false;
            PlayerSettings.allowedAutorotateToLandscapeLeft = true;
            PlayerSettings.allowedAutorotateToLandscapeRight = true;
            PlayerSettings.runInBackground = false;

            // desktop
            PlayerSettings.fullScreenMode = FullScreenMode.FullScreenWindow;
            PlayerSettings.resizableWindow = true;
            PlayerSettings.defaultScreenWidth = 1280;
            PlayerSettings.defaultScreenHeight = 720;
            PlayerSettings.SetScriptingBackend(NamedBuildTarget.Standalone, ScriptingImplementation.Mono2x);

            // android: 64-bit needs IL2CPP
            PlayerSettings.SetApplicationIdentifier(NamedBuildTarget.Android, "com.phbcompany.dungeons");
            PlayerSettings.SetScriptingBackend(NamedBuildTarget.Android, ScriptingImplementation.IL2CPP);
            PlayerSettings.Android.targetArchitectures = AndroidArchitecture.ARM64 | AndroidArchitecture.ARMv7;
            int code;
            if (int.TryParse(Arg("-androidVersionCode"), out code) && code > 0) PlayerSettings.Android.bundleVersionCode = code;
        }
    }
}
