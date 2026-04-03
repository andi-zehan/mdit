import { ipcMain, BrowserWindow } from 'electron'
import Store from 'electron-store'

interface WindowBounds {
  x?: number
  y?: number
  width: number
  height: number
}

export function restoreWindowState(store: Store): WindowBounds {
  const bounds = store.get('windowBounds') as WindowBounds | undefined
  return {
    width: bounds?.width ?? 1200,
    height: bounds?.height ?? 800,
    x: bounds?.x,
    y: bounds?.y
  }
}

export function saveWindowState(store: Store, window: BrowserWindow): void {
  if (window.isMinimized() || window.isMaximized()) return
  const bounds = window.getBounds()
  store.set('windowBounds', bounds)
}

export function setupWindowIpc(store: Store): void {
  ipcMain.handle('window:set-title', (_event, title: string) => {
    const window = BrowserWindow.getFocusedWindow()
    if (window) window.setTitle(title)
  })

  ipcMain.handle('window:get-split-ratio', () => {
    return (store.get('splitRatio', 0.5) as number)
  })

  ipcMain.handle('window:set-split-ratio', (_event, ratio: number) => {
    store.set('splitRatio', ratio)
  })

  ipcMain.handle('settings:get', (_event, key: string, defaultValue?: unknown) => {
    return store.get(key, defaultValue)
  })

  ipcMain.handle('settings:set', (_event, key: string, value: unknown) => {
    store.set(key, value)
  })
}
