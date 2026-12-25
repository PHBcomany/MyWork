const { app, BrowserWindow, Menu, shell, ipcMain, dialog } = require('electron');
const path = require('path');
const host = require('./host');
const { createStore } = require('./save');

// на ноутбуках с двумя видеокартами берём быструю
app.commandLine.appendSwitch('force_high_performance_gpu');

let win = null, falls = [];
function create() {
  win = new BrowserWindow({
    width: 1400, height: 860, minWidth: 960, minHeight: 600, show: false,
    backgroundColor: '#0e0b14', title: 'Данженс', autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, preload: path.join(__dirname, 'preload.js') }
  });
  Menu.setApplicationMenu(null);
  win.once('ready-to-show', () => { win.maximize(); win.show(); });
  win.loadFile(path.join(__dirname, '..', 'www', 'index.html'));
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('before-input-event', (e, i) => {
    if (i.type !== 'keyDown') return;
    if (i.key === 'F11' || (i.key === 'Enter' && i.alt)) win.setFullScreen(!win.isFullScreen());
  });
  // страница игры упала (не хватило памяти, сбой драйвера): открываем её заново, а не оставляем пустое окно
  win.webContents.on('render-process-gone', (e, d) => {
    if (d.reason === 'clean-exit' || !win) return;
    const now = Date.now();
    falls = falls.filter(t => now - t < 120000).concat(now);
    if (falls.length < 4) return win.webContents.reload();
    dialog.showErrorBox('Данженс', 'Игра несколько раз подряд не смогла продолжить работу. Герой сохранён. Закройте лишние программы и откройте игру ещё раз.');
    app.quit();
  });
  win.on('close', () => saves.flush());
  win.on('closed', () => { win = null; });
}

// действия принимаем только от страницы игры
const own = e => !!win && e.sender === win.webContents && e.senderFrame === win.webContents.mainFrame && e.senderFrame.url.startsWith('file:');

// копия сохранения в файле
const saves = createStore(path.join(app.getPath('userData'), 'saves'));
ipcMain.on('save:get', e => { e.returnValue = own(e) ? saves.get() : null; });
ipcMain.on('save:put', (e, text) => { if (own(e)) saves.put(text); });
app.on('will-quit', () => saves.flush());

// игра вместе по домашней сети
const lan = (name, f) => ipcMain.handle(name, (e, a) => {
  if (!own(e)) throw new Error('нет доступа');
  return f(a);
});
// у многих включён прокси или VPN: к другу в той же сети идём напрямую
const direct = () => win.webContents.session.setProxy({ mode: 'direct' });
lan('lan:open', async name => { await direct(); return host.open(String(name || 'Игра').slice(0, 24)); });
lan('lan:close', () => host.close());
lan('lan:find', async () => { await direct(); return host.find(); });
// при выходе гости сразу узнают, что игра закрыта
app.on('before-quit', e => {
  if (!host.isOpen()) return;
  e.preventDefault();
  host.close().finally(() => app.quit());
});

// вторая копия игры не открывается: две копии портили бы одно и то же сохранение
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  app.whenReady().then(create);
  app.on('window-all-closed', () => app.quit());
}
