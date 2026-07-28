import { contextBridge, ipcRenderer } from 'electron';
contextBridge.exposeInMainWorld('condominio', {
  load: () => ipcRenderer.invoke('vault:load'),
  save: (expenses: unknown) => ipcRenderer.invoke('vault:save', expenses),
  setApiKey: (key: string) => ipcRenderer.invoke('settings:set-api-key', key),
  hasApiKey: () => ipcRenderer.invoke('settings:has-api-key'),
  analyze: (expenses: unknown) => ipcRenderer.invoke('ai:analyze', expenses),
});
