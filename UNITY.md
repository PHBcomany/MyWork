# Данженс на Unity

Unity 6 (6000.0.86f1), встроенный рендер, всё строится из кода: сцена пустая, игра запускается из `Game.Boot`.

## Структура
- `Assets/Scripts` — игра: данные (классы, подземелья, мобы, боссы), воксельные модели, герой, мобы, дом, город, подземелья, интерфейс.
- `Assets/Resources` — два шейдера для вокселей.
- `Assets/Editor/BuildScript.cs` — сборка для CI и меню Dungeons в редакторе.

## Сборка в GitHub Actions
Нужно один раз добавить секреты в репозитории (Settings > Secrets and variables > Actions):
1. Установить Unity Hub, войти в аккаунт Unity, Preferences > Licenses > Add > Get a free personal license.
2. `UNITY_LICENSE` — содержимое файла `C:\ProgramData\Unity\Unity_lic.ulf`.
3. `UNITY_EMAIL` и `UNITY_PASSWORD` — почта и пароль аккаунта Unity.
4. Выйти из аккаунта в Unity Hub, чтобы лицензия освободилась для CI.

После этого каждый push в ветку `unity-port` собирает APK и архив для Windows и выкладывает их в релиз `unity-N`.

## Открыть в редакторе
Открыть папку в Unity Hub (версия 6000.0.86f1), затем меню Dungeons > Prepare project и Play в сцене `Assets/Scenes/Main.unity`.
