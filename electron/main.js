const { app, BrowserWindow, Menu, shell, ipcMain } = require('electron');
const path = require('path');
const host = require('./host');

// на ноутбуках с двумя видеокартами берём быструю
app.commandLine.appendSwitch('force_high_performance_gpu');

let win = null;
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
  win.on('closed', () => { win = null; });
}

// игра вместе по домашней сети: действия принимаем только от страницы игры
const lan = (name, f) => ipcMain.handle(name, (e, a) => {
  if (!win || e.sender !== win.webContents || e.senderFrame !== win.webContents.mainFrame || !e.senderFrame.url.startsWith('file:')) throw new Error('нет доступа');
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
