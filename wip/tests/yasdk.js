// подставная площадка Яндекс Игр для проверок. Настройки в window.__Y до загрузки: { ad:'ok'|'often'|'error'|'mute', boot: секунд рекламы при запуске, silent: не отвечает, nocloud }
(function () {
  var Y = window.__Y = window.__Y || {}, L = Y.log = [], H = {}, R = window.localStorage, t0 = performance.now();
  function log(w) { L.push(w + '@' + ((performance.now() - t0) / 1000).toFixed(1)); }
  function fire(n) { log(n); (H[n] || []).forEach(function (f) { f(); }); }
  function cover(txt) { var d = document.createElement('div'); d.id = 'fakead'; d.textContent = txt; d.style.cssText = 'position:fixed;inset:0;top:0;left:0;right:0;bottom:0;z-index:99999;background:#123;color:#fff;display:flex;align-items:center;justify-content:center;font:24px sans-serif'; document.body.appendChild(d); return d; }
  var box = { getItem: function (k) { return R.getItem('ya:' + k); }, setItem: function (k, v) { R.setItem('ya:' + k, v); }, removeItem: function (k) { R.removeItem('ya:' + k); }, clear: function () { Object.keys(R).forEach(function (k) { if (k.indexOf('ya:') === 0) R.removeItem(k); }); }, key: function (i) { return Object.keys(R).filter(function (k) { return k.indexOf('ya:') === 0; })[i] || null; }, get length() { return Object.keys(R).filter(function (k) { return k.indexOf('ya:') === 0; }).length; } };
  var sdk = {
    on: function (n, f) { (H[n] = H[n] || []).push(f); }, off: function (n, f) { H[n] = (H[n] || []).filter(function (x) { return x !== f; }); },
    environment: { i18n: { lang: 'ru' } },
    features: { LoadingAPI: { ready: function () { log('ГОТОВА'); } }, GameplayAPI: { start: function () { log('start'); }, stop: function () { log('stop'); } } },
    adv: { showFullscreenAdv: function (o) {
      var c = o.callbacks, m = Y.ad || 'ok'; log('реклама:' + m); if (m === 'mute') return; if (m === 'often') { setTimeout(function () { c.onClose(false); }, 50); return; } if (m === 'error') { setTimeout(function () { c.onError({ message: 'нет рекламы' }); c.onClose(false); }, 50); return; }
      setTimeout(function () { var d = cover('РЕКЛАМА'); fire('game_api_pause'); c.onOpen(); Y.close = function () { d.remove(); Y.close = null; fire('game_api_resume'); c.onClose(true); log('закрыта'); }; }, 120);
    } },
    getStorage: function () { return Promise.resolve(box); },
    getPlayer: function () { return Y.nocloud ? Promise.reject(new Error('игрок не вошёл')) : Promise.resolve({ getData: function () { var t = R.getItem('__cloud'); return new Promise(function (r) { setTimeout(function () { r(t ? JSON.parse(t) : {}); }, 150); }); }, setData: function (d, now) { log('облако:' + (d.save || '').length); R.setItem('__cloud', JSON.stringify(d)); return Promise.resolve(); } }); }
  };
  window.YaGames = { init: function () { log('init'); return Y.silent ? new Promise(function () { }) : new Promise(function (r) { setTimeout(function () { r(sdk); if (Y.boot) setTimeout(function () { var d = cover('РЕКЛАМА ПРИ ЗАПУСКЕ'); fire('game_api_pause'); setTimeout(function () { d.remove(); fire('game_api_resume'); }, Y.boot * 1000); }, 60); }, 250); }); } };
})();
