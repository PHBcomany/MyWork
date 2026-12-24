const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');

// на ноутбуках с двумя видеокартами берём быструю
app.commandLine.appendSwitch('force_high_performance_gpu');

let win = null;
function create() {
  win = new BrowserWindow({
    width: 1400, height: 860, minWidth: 960, minHeight: 600, show: false,
    backgroundColor: '#0e0b14', title: 'Данженс', autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true }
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

// вторая копия игры не открывается: две копии портили бы одно и то же сохранение
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  app.whenReady().then(create);
  app.on('window-all-closed', () => app.quit());
}
