// Вторая копия сохранения: обычный файл в папке игры (saves). Если память страницы пропадёт или испортится,
// например выключили свет, герои вернутся из файла. Прошлая сессия лежит рядом, в dungeons.prev.json.
const fs = require('fs');
const path = require('path');

const MAX = 8e6;        // настоящее сохранение в десятки раз меньше
const PAUSE = 15000;    // пишем не чаще, чтобы не занимать диск во время игры

function createStore(dir, pause = PAUSE) {
  const now = path.join(dir, 'dungeons.json'), old = path.join(dir, 'dungeons.prev.json');
  let text = null, timer = null, kept = false;

  const heroes = t => { try { const c = JSON.parse(t).chars; return Array.isArray(c) ? c.length : -1; } catch (e) { return -1; } };
  const read = f => { try { const t = fs.readFileSync(f, 'utf8'); return heroes(t) >= 0 ? t : null; } catch (e) { return null; } };

  function begin() {
    if (kept) return;
    fs.mkdirSync(dir, { recursive: true });
    if (heroes(read(now)) > 0) fs.copyFileSync(now, old);
    kept = true;
  }
  // пишем рядом и только потом меняем файл: недописанного сохранения не бывает
  async function write() {
    const t = text, part = now + '.tmp';
    try {
      begin();
      const f = await fs.promises.open(part, 'w');
      try { await f.writeFile(t); await f.sync(); } finally { await f.close(); }
      if (text === null) return;                  // пока писали, игра закрылась, файл уже записан
      fs.renameSync(part, now);
      if (text === t) text = null;
    } catch (e) { /* файл занят или диск полон: повторим через ту же паузу */ }
  }
  function plan() {
    if (!timer) timer = setTimeout(async () => { await write(); timer = null; if (text !== null) plan(); }, pause);
  }
  return {
    get: () => text || read(now) || read(old),
    put(t) {
      if (typeof t !== 'string' || t.length > MAX || heroes(t) < 0) return false;
      text = t; plan();
      return true;
    },
    // при выходе ждать нельзя: пишем сразу
    flush() {
      if (text === null) return;
      const part = now + '.end';
      try { begin(); fs.writeFileSync(part, text); fs.renameSync(part, now); text = null; } catch (e) { /* останется прошлая копия */ }
    }
  };
}

module.exports = { createStore };
