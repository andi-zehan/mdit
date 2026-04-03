import { contextBridge, ipcRenderer } from 'electron'

const api = {
  // File operations
  openFileDialog: () => ipcRenderer.invoke('file:open-dialog'),
  readFile: (path: string) => ipcRenderer.invoke('file:read', path),
  saveFile: (path: string, content: string, lineEnding: string) =>
    ipcRenderer.invoke('file:save', path, content, lineEnding),
  saveFileDialog: (defaultPath?: string) => ipcRenderer.invoke('file:save-dialog', defaultPath),
  getRecentFiles: () => ipcRenderer.invoke('file:get-recent'),
  addRecentFile: (path: string) => ipcRenderer.invoke('file:add-recent', path),
  showUnsavedDialog: () => ipcRenderer.invoke('file:show-unsaved-dialog'),

  // Export
  exportPdf: (htmlContent: string) => ipcRenderer.invoke('export:pdf', htmlContent),

  // Window
  setTitle: (title: string) => ipcRenderer.invoke('window:set-title', title),
  getSplitRatio: () => ipcRenderer.invoke('window:get-split-ratio'),
  setSplitRatio: (ratio: number) => ipcRenderer.invoke('window:set-split-ratio', ratio),
  openExternal: (url: string) => ipcRenderer.invoke('shell:open-external', url),

  // Settings
  getSetting: (key: string, defaultValue?: unknown) =>
    ipcRenderer.invoke('settings:get', key, defaultValue),
  setSetting: (key: string, value: unknown) => ipcRenderer.invoke('settings:set', key, value),

  // Menu events
  onMenuEvent: (channel: string, callback: (...args: unknown[]) => void) => {
    const handler = (_event: Electron.IpcRendererEvent, ...args: unknown[]) => callback(...args)
    ipcRenderer.on(channel, handler)
    return () => ipcRenderer.removeListener(channel, handler)
  },

  // Close handling
  onBeforeClose: (callback: () => void) => {
    const handler = () => callback()
    ipcRenderer.on('app:before-close', handler)
    return () => ipcRenderer.removeListener('app:before-close', handler)
  },
  confirmClose: (canClose: boolean) => {
    ipcRenderer.send('app:confirm-close', canClose)
  }
}

export type Api = typeof api

contextBridge.exposeInMainWorld('api', api)
