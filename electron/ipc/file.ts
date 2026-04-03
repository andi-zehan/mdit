import { ipcMain, dialog, BrowserWindow } from 'electron'
import { readFile, writeFile } from 'fs/promises'
import { basename } from 'path'
import Store from 'electron-store'

const MAX_RECENT_FILES = 10

export function setupFileIpc(
  store: Store,
  onRecentFilesChanged?: (recentFiles: string[]) => void
): void {
  ipcMain.handle('file:open-dialog', async () => {
    const window = BrowserWindow.getFocusedWindow()
    if (!window) return null

    const result = await dialog.showOpenDialog(window, {
      properties: ['openFile'],
      filters: [
        { name: 'Markdown Files', extensions: ['md', 'markdown'] },
        { name: 'All Files', extensions: ['*'] }
      ]
    })

    if (result.canceled || result.filePaths.length === 0) return null
    return result.filePaths[0]
  })

  ipcMain.handle('file:read', async (_event, filePath: string) => {
    const buffer = await readFile(filePath)
    // Detect and strip BOM
    let content: string
    if (buffer[0] === 0xef && buffer[1] === 0xbb && buffer[2] === 0xbf) {
      content = buffer.subarray(3).toString('utf-8')
    } else {
      content = buffer.toString('utf-8')
    }

    // Detect line endings
    const hasCRLF = content.includes('\r\n')
    const lineEnding = hasCRLF ? 'CRLF' : 'LF'

    // Normalize to LF internally
    const normalized = content.replace(/\r\n/g, '\n')

    return { content: normalized, lineEnding }
  })

  ipcMain.handle(
    'file:save',
    async (_event, filePath: string, content: string, lineEnding: string) => {
      // Convert LF to the target line ending
      const output = lineEnding === 'CRLF' ? content.replace(/\n/g, '\r\n') : content
      await writeFile(filePath, output, 'utf-8')
      return true
    }
  )

  ipcMain.handle('file:save-dialog', async (_event, defaultPath?: string) => {
    const window = BrowserWindow.getFocusedWindow()
    if (!window) return null

    const result = await dialog.showSaveDialog(window, {
      defaultPath: defaultPath || 'untitled.md',
      filters: [
        { name: 'Markdown Files', extensions: ['md', 'markdown'] },
        { name: 'All Files', extensions: ['*'] }
      ]
    })

    if (result.canceled || !result.filePath) return null
    return result.filePath
  })

  ipcMain.handle('file:get-recent', () => {
    return (store.get('recentFiles', []) as string[])
  })

  ipcMain.handle('file:add-recent', (_event, filePath: string) => {
    const recent = (store.get('recentFiles', []) as string[]).filter((f) => f !== filePath)
    recent.unshift(filePath)
    if (recent.length > MAX_RECENT_FILES) recent.length = MAX_RECENT_FILES
    store.set('recentFiles', recent)
    onRecentFilesChanged?.(recent)
    return recent
  })

  ipcMain.handle('file:show-unsaved-dialog', async () => {
    const window = BrowserWindow.getFocusedWindow()
    if (!window) return 'discard'

    const result = await dialog.showMessageBox(window, {
      type: 'warning',
      buttons: ['Save', "Don't Save", 'Cancel'],
      defaultId: 0,
      cancelId: 2,
      title: 'Unsaved Changes',
      message: 'Do you want to save the changes to this document?',
      detail: 'Your changes will be lost if you close without saving.'
    })

    switch (result.response) {
      case 0:
        return 'save'
      case 1:
        return 'discard'
      default:
        return 'cancel'
    }
  })
}
