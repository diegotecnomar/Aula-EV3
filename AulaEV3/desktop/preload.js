const {contextBridge, ipcRenderer} = require('electron');
contextBridge.exposeInMainWorld('aulaBluetooth', {
  available: process.platform === 'linux',
  connect: address => ipcRenderer.invoke('bt-direct-connect', address),
  write: data => ipcRenderer.invoke('bt-direct-write', Array.from(data)),
  close: () => ipcRenderer.invoke('bt-direct-close'),
  onEvent: callback => { const listener = (_event, data) => callback(data); ipcRenderer.on('bt-direct-event', listener); return () => ipcRenderer.removeListener('bt-direct-event', listener); }
});
