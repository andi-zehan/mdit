export interface ShortcutItem {
  shortcut: string
  description: string
}

export interface ShortcutSection {
  title: string
  items: ShortcutItem[]
}

export const shortcutSections: ShortcutSection[] = [
  {
    title: 'File',
    items: [
      { shortcut: 'Ctrl/Cmd+N', description: 'New file' },
      { shortcut: 'Ctrl/Cmd+O', description: 'Open file' },
      { shortcut: 'Ctrl/Cmd+S', description: 'Save' },
      { shortcut: 'Ctrl/Cmd+Shift+S', description: 'Save As' }
    ]
  },
  {
    title: 'Edit',
    items: [
      { shortcut: 'Ctrl/Cmd+F', description: 'Find' },
      { shortcut: 'Ctrl/Cmd+H', description: 'Replace' },
      { shortcut: 'Ctrl/Cmd+Z', description: 'Undo' },
      { shortcut: 'Ctrl/Cmd+Shift+Z', description: 'Redo' },
      { shortcut: 'Tab', description: 'Indent' },
      { shortcut: 'Shift+Tab', description: 'Outdent' }
    ]
  },
  {
    title: 'View',
    items: [
      { shortcut: 'Ctrl/Cmd+=', description: 'Zoom in' },
      { shortcut: 'Ctrl/Cmd+-', description: 'Zoom out' },
      { shortcut: 'Ctrl/Cmd+0', description: 'Reset zoom' },
      { shortcut: 'Ctrl/Cmd+Shift+R', description: 'Refresh preview' },
      { shortcut: 'Ctrl/Cmd+,', description: 'Preferences' },
      { shortcut: 'Ctrl/Cmd+/', description: 'Keyboard shortcuts' }
    ]
  }
]
