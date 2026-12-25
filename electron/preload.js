// Игра получает только эти действия: открыть игру для друзей, закрыть её, найти игры рядом,
// прочитать и записать копию сохранения, сохранить героев в файл, который выберет игрок
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('dgLan', {
  open: name => ipcRenderer.invoke('lan:open', String(name || '').slice(0, 24)),
  close: () => ipcRenderer.invoke('lan:close'),
  find: () => ipcRenderer.invoke('lan:find')
});
contextBridge.exposeInMainWorld('dgSave', {
  get: () => ipcRenderer.sendSync('save:get'),
  put: text => ipcRenderer.send('save:put', String(text)),
  file: (name, text) => ipcRenderer.invoke('save:file', String(name), String(text))
});
