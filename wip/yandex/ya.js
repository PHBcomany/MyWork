// Яндекс Игры. Этот файл загружается раньше игры и сам её запускает, когда площадка ответила.
// Даёт игре: рекламу между переходами, паузу по просьбе площадки, копию героев в облаке игрока.
// Говорит площадке: «игра открылась», «сейчас играют», «игра на паузе».
// Площадка не ответила: игра всё равно открывается, только без рекламы и облака.
(function () {
  var y = null, open = false, hold = 0, run = false, player = null, cloud = null, want = null, sent = null, timer = 0;
  window.dgWeb = 1;
  function tell(w) { if (window.dgAd) window.dgAd(w); }

  // ---- правила площадки для страницы ----
  // долгое касание и правая кнопка мыши не открывают меню браузера
  document.addEventListener('contextmenu', function (e) { if (!/^(INPUT|TEXTAREA)$/.test(e.target.tagName || '')) e.preventDefault(); });
  // окно потеряло фокус: звук молчит. Фокус вернулся или человек что-то нажал: звук снова есть
  var still = 0; function quiet(v) { if (still === v) return; still = v; if (window.dgQuiet) window.dgQuiet(v); }
  addEventListener('blur', function () { quiet(1); });
  ['focus', 'pointerdown', 'keydown'].forEach(function (k) { addEventListener(k, function () { quiet(0); }, true); });
  // язык спрашиваем у площадки. Переводов пока нет, поэтому для всех остаётся русский
  var TEXTS = ['ru']; function speak(l) { window.dgLang = TEXTS.indexOf(l) < 0 ? TEXTS[0] : l; document.documentElement.lang = window.dgLang; }

  // ---- реклама: те же вызовы, что у приложения на телефоне ----
  window.dgAds = {
    load: function () { }, mute: function () { }, cancel: function () { },
    ready: function () { return !!(y && y.adv); },
    showing: function () { return open; },
    show: function () {
      var end = false, fin = function (w) { if (end) return; end = true; open = false; tell(w); };
      y.adv.showFullscreenAdv({ callbacks: {
        onOpen: function () { open = true; tell('open'); },
        onClose: function (was) { fin(was ? 'close' : 'none'); },
        onError: function () { fin('fail'); }
      } });
    },
    about: function () { return 'Яндекс Игры: ' + (y ? 'площадка ответила' : 'площадка не ответила') + ', облако: ' + (player ? 'есть' : 'нет'); }
  };

  // ---- вторая копия героев в облаке игрока: игра сама берёт ту, что новее ----
  function push() {
    timer = 0; if (!player || want === null || want === sent) return; var t = want;
    // площадка хранит до 200 КБ на игрока
    if (t.length > 190000) { sent = t; return; }
    player.setData({ save: t }, true).then(function () { sent = t; }, function () { if (!timer) timer = setTimeout(push, 90000); });
  }
  function cloudOn(p, d) {
    player = p; cloud = d && typeof d.save === 'string' ? d.save : null; sent = cloud;
    window.dgSave = { get: function () { return cloud; }, put: function (t) { want = t; if (!timer) timer = setTimeout(push, 20000); } };
    document.addEventListener('visibilitychange', function () { if (document.hidden) { clearTimeout(timer); push(); } });
  }

  // ---- запуск ----
  function start() {
    if (run) return; run = true;
    var s = document.createElement('script'); s.src = 'game.js'; s.onload = function () { if (hold && window.dgHold) window.dgHold(hold); if (still && window.dgQuiet) window.dgQuiet(1); watch(); };
    document.body.appendChild(s);
  }
  function watch() {
    var told = false, play = false;
    setInterval(function () {
      if (!y || !window.dgOn) return; var f = y.features || {}, L = document.getElementById('load');
      if (!told) { if (L && L.classList.contains('on')) return; told = true; if (f.LoadingAPI) f.LoadingAPI.ready(); }
      var p = !hold && !open && !document.hidden && !!(window.dgPlay && window.dgPlay());
      if (p !== play) { play = p; if (f.GameplayAPI) f.GameplayAPI[p ? 'start' : 'stop'](); }
    }, 250);
  }
  function pause(v) { hold = v; if (window.dgHold) window.dgHold(v); }

  var late = setTimeout(start, 9000); // площадка молчит: не держим человека на экране загрузки
  function go() { clearTimeout(late); start(); }
  function off(e) { console.warn('Яндекс Игры: ' + (e && e.message || e)); go(); }
  if (!window.YaGames) { off('нет SDK'); return; }
  window.YaGames.init().then(function (q) {
    y = q; var at = y.environment && y.environment.i18n; speak(at && at.lang);
    if (y.on) { y.on('game_api_pause', function () { pause(1); }); y.on('game_api_resume', function () { pause(0); }); }
    if (run) return;
    // хранилище площадки: на iPhone обычное хранилище страницы внутри площадки может пропасть
    var box = y.getStorage ? y.getStorage().then(function (s) { Object.defineProperty(window, 'localStorage', { get: function () { return s; }, configurable: true }); }, function () { }) : Promise.resolve();
    box.then(function () { return y.getPlayer ? y.getPlayer({ scopes: false }) : null; })
      .then(function (p) { return p && p.getData ? p.getData(['save']).then(function (d) { if (!run) cloudOn(p, d); }) : null; })
      .then(go, off);
  }, off);
})();
