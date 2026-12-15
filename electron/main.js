const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');
function create() {
  const win = new BrowserWindow({
    width: 1400, height: 860, minWidth: 960, minHeight: 600,
    backgroundColor: '#0e0b14', title: 'Данженс', autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, '..', 'www', 'index.html'));
  win.webContents.on('before-input-event', (e, i) => { if (i.key === 'F11' && i.type === 'keyDown') win.setFullScreen(!win.isFullScreen()); });
}
app.whenReady().then(create);
app.on('window-all-closed', () => app.quit());
