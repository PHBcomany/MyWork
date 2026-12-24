// Игра получает только эти три действия: открыть игру для друзей, закрыть её и найти игры рядом
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('dgLan', {
  open: name => ipcRenderer.invoke('lan:open', String(name || '').slice(0, 24)),
  close: () => ipcRenderer.invoke('lan:close'),
  find: () => ipcRenderer.invoke('lan:find')
});
