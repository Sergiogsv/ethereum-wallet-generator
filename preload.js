const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  saveWallet: (walletData) => ipcRenderer.invoke('save-wallet', walletData),
  showAbout: () => ipcRenderer.invoke('show-about')
});
