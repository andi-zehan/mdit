import { BrowserWindow, Menu, MenuItemConstructorOptions, app } from 'electron'
import { basename } from 'path'

const isMac = process.platform === 'darwin'

function buildRecentFilesSubmenu(
  window: BrowserWindow,
  recentFiles: string[]
): MenuItemConstructorOptions[] {
  if (recentFiles.length === 0) {
    return [{ label: 'No Recent Files', enabled: false }]
  }

  return recentFiles.map((filePath) => ({
    label: basename(filePath),
    sublabel: filePath,
    click: () => window.webContents.send('menu:open-recent', filePath)
  }))
}

export function buildMenu(window: BrowserWindow, recentFiles: string[] = []): Menu {
  const template: MenuItemConstructorOptions[] = [
    ...(isMac
      ? [
          {
            label: app.name,
            submenu: [
              { role: 'about' as const },
              { type: 'separator' as const },
              { role: 'services' as const },
              { type: 'separator' as const },
              { role: 'hide' as const },
              { role: 'hideOthers' as const },
              { role: 'unhide' as const },
              { type: 'separator' as const },
              { role: 'quit' as const }
            ]
          }
        ]
      : []),
    {
      label: 'File',
      submenu: [
        {
          label: 'New',
          accelerator: 'CmdOrCtrl+N',
          click: () => window.webContents.send('menu:new')
        },
        {
          label: 'Open...',
          accelerator: 'CmdOrCtrl+O',
          click: () => window.webContents.send('menu:open')
        },
        { type: 'separator' },
        {
          label: 'Save',
          accelerator: 'CmdOrCtrl+S',
          click: () => window.webContents.send('menu:save')
        },
        {
          label: 'Save As...',
          accelerator: 'CmdOrCtrl+Shift+S',
          click: () => window.webContents.send('menu:save-as')
        },
        { type: 'separator' },
        {
          label: 'Export as PDF...',
          click: () => window.webContents.send('menu:export-pdf')
        },
        { type: 'separator' },
        {
          label: 'Recent Files',
          id: 'recent-files',
          submenu: buildRecentFilesSubmenu(window, recentFiles)
        },
        { type: 'separator' },
        isMac ? { role: 'close' } : { role: 'quit' }
      ]
    },
    {
      label: 'Edit',
      submenu: [
        { role: 'undo' },
        { role: 'redo' },
        { type: 'separator' },
        { role: 'cut' },
        { role: 'copy' },
        { role: 'paste' },
        { role: 'selectAll' },
        { type: 'separator' },
        {
          label: 'Find',
          accelerator: 'CmdOrCtrl+F',
          click: () => window.webContents.send('menu:find')
        },
        {
          label: 'Replace',
          accelerator: 'CmdOrCtrl+H',
          click: () => window.webContents.send('menu:replace')
        },
        { type: 'separator' },
        {
          label: 'Preferences...',
          accelerator: 'CmdOrCtrl+,',
          click: () => window.webContents.send('menu:preferences')
        }
      ]
    },
    {
      label: 'View',
      submenu: [
        {
          label: 'Refresh Preview',
          accelerator: 'CmdOrCtrl+Shift+R',
          click: () => window.webContents.send('menu:refresh-preview')
        },
        { type: 'separator' },
        {
          label: 'Toggle Word Wrap',
          click: () => window.webContents.send('menu:toggle-word-wrap')
        },
        {
          label: 'Toggle Invisible Characters',
          click: () => window.webContents.send('menu:toggle-invisible-chars')
        },
        {
          label: 'Toggle Markdown Guide',
          click: () => window.webContents.send('menu:toggle-guide')
        },
        { type: 'separator' },
        {
          label: 'Zoom In',
          accelerator: 'CmdOrCtrl+=',
          click: () => window.webContents.send('menu:zoom-in')
        },
        {
          label: 'Zoom Out',
          accelerator: 'CmdOrCtrl+-',
          click: () => window.webContents.send('menu:zoom-out')
        },
        {
          label: 'Reset Zoom',
          accelerator: 'CmdOrCtrl+0',
          click: () => window.webContents.send('menu:zoom-reset')
        },
        { type: 'separator' },
        {
          label: 'Toggle Dark Theme',
          click: () => window.webContents.send('menu:toggle-theme')
        },
        { type: 'separator' },
        {
          label: 'Keyboard Shortcuts',
          accelerator: 'CmdOrCtrl+/',
          click: () => window.webContents.send('menu:show-shortcuts')
        }
      ]
    },
    {
      label: 'Help',
      submenu: [
        {
          label: 'About mdit',
          click: () => window.webContents.send('menu:about')
        }
      ]
    }
  ]

  return Menu.buildFromTemplate(template)
}
