# пока идёт проверка, складывает журнал и снимки в ветку dungeons-shots-win-live
$env:GIT_TERMINAL_PROMPT = '0'
New-Item -ItemType Directory -Force live | Out-Null
git -C live init -q
git -C live checkout -q -b live
foreach ($i in 1..40) {
  Start-Sleep 20
  Copy-Item shots/* live/ -Recurse -Force -ErrorAction SilentlyContinue
  git -C live add -A
  git -C live -c user.name=ci -c user.email=ci@users.noreply.github.com commit -q --allow-empty -m "Журнал $i"
  git -C live push -qf $env:LIVE live:dungeons-shots-win-live
}
