const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('api', {
  fetchJson: (url) => ipcRenderer.invoke('fetch-json', url),
  fetchText: (url) => ipcRenderer.invoke('fetch-text', url)
});
