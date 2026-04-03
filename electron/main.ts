import { app, BrowserWindow, Menu, shell, ipcMain, session } from 'electron'
import { join } from 'path'
import Store from 'electron-store'
import { setupFileIpc } from './ipc/file'
import { setupExportIpc } from './ipc/export'
import { setupWindowIpc, restoreWindowState, saveWindowState } from './ipc/window'
import { buildMenu } from './menu'

const store = new Store()

let mainWindow: BrowserWindow | null = null

function refreshApplicationMenu(): void {
  if (!mainWindow || mainWindow.isDestroyed()) return
  const recentFiles = store.get('recentFiles', []) as string[]
  Menu.setApplicationMenu(buildMenu(mainWindow, recentFiles))
}

function createWindow(): void {
  const bounds = restoreWindowState(store)

  mainWindow = new BrowserWindow({
    width: bounds.width,
    height: bounds.height,
    x: bounds.x,
    y: bounds.y,
    minWidth: 800,
    minHeight: 600,
    show: false,
    title: 'mdit — Untitled',
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false,
      spellcheck: true
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow!.show()
  })

  mainWindow.on('close', (e) => {
    e.preventDefault()
    mainWindow!.webContents.send('app:before-close')
  })

  mainWindow.on('resize', () => saveWindowState(store, mainWindow!))
  mainWindow.on('move', () => saveWindowState(store, mainWindow!))

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  refreshApplicationMenu()

  if (!app.isPackaged && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

app.whenReady().then(() => {
  try {
    session.defaultSession.setSpellCheckerLanguages(['en-US'])
  } catch {
    // Keep startup resilient if the platform does not expose spellchecker languages.
  }

  setupFileIpc(store, refreshApplicationMenu)
  setupExportIpc()
  setupWindowIpc(store)

  ipcMain.handle('shell:open-external', (_event, url: string) => {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      return shell.openExternal(url)
    }
    return false
  })

  ipcMain.on('app:confirm-close', (_event, canClose: boolean) => {
    if (canClose && mainWindow) {
      mainWindow.removeAllListeners('close')
      mainWindow.close()
    }
  })

  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
