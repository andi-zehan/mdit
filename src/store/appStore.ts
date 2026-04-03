import { create } from 'zustand'
import { EditorView } from '@codemirror/view'

export interface AppState {
  // Document
  filePath: string | null
  content: string
  savedContent: string
  lineEnding: 'LF' | 'CRLF'
  isDirty: boolean

  // Editor
  editorView: EditorView | null
  cursorLine: number
  cursorCol: number

  // Preview
  previewHtml: string
  previewTrigger: number // increment to trigger preview refresh

  // Settings
  theme: 'light' | 'dark'
  wordWrap: boolean
  showInvisibles: boolean
  livePreview: boolean
  fontSize: number
  fontFamily: string
  guideOpen: boolean
  settingsOpen: boolean
  shortcutsOpen: boolean
  zoom: number

  // Actions
  setFilePath: (path: string | null) => void
  setContent: (content: string) => void
  setSavedContent: (content: string) => void
  setLineEnding: (ending: 'LF' | 'CRLF') => void
  setEditorView: (view: EditorView | null) => void
  setCursor: (line: number, col: number) => void
  setPreviewHtml: (html: string) => void
  triggerPreviewRefresh: () => void
  setTheme: (theme: 'light' | 'dark') => void
  toggleTheme: () => void
  setWordWrap: (wrap: boolean) => void
  toggleWordWrap: () => void
  setShowInvisibles: (show: boolean) => void
  toggleInvisibles: () => void
  setLivePreview: (live: boolean) => void
  setFontSize: (size: number) => void
  setFontFamily: (family: string) => void
  setGuideOpen: (open: boolean) => void
  toggleGuide: () => void
  setSettingsOpen: (open: boolean) => void
  setShortcutsOpen: (open: boolean) => void
  setZoom: (zoom: number) => void
  zoomIn: () => void
  zoomOut: () => void
  zoomReset: () => void
  newDocument: () => void
}

export const useAppStore = create<AppState>((set, get) => ({
  // Document
  filePath: null,
  content: '',
  savedContent: '',
  lineEnding: 'LF',
  get isDirty() {
    return get().content !== get().savedContent
  },

  // Editor
  editorView: null,
  cursorLine: 1,
  cursorCol: 1,

  // Preview
  previewHtml: '',
  previewTrigger: 0,

  // Settings
  theme: 'light',
  wordWrap: true,
  showInvisibles: false,
  livePreview: true,
  fontSize: 14,
  fontFamily: "'JetBrains Mono', 'Fira Code', 'Consolas', monospace",
  guideOpen: true,
  settingsOpen: false,
  shortcutsOpen: false,
  zoom: 100,

  // Actions
  setFilePath: (path) => set({ filePath: path }),
  setContent: (content) => set({ content }),
  setSavedContent: (content) => set({ savedContent: content }),
  setLineEnding: (ending) => set({ lineEnding: ending }),
  setEditorView: (view) => set({ editorView: view }),
  setCursor: (line, col) => set({ cursorLine: line, cursorCol: col }),
  setPreviewHtml: (html) => set({ previewHtml: html }),
  triggerPreviewRefresh: () => set((s) => ({ previewTrigger: s.previewTrigger + 1 })),
  setTheme: (theme) => set({ theme }),
  toggleTheme: () => set((s) => ({ theme: s.theme === 'light' ? 'dark' : 'light' })),
  setWordWrap: (wrap) => set({ wordWrap: wrap }),
  toggleWordWrap: () => set((s) => ({ wordWrap: !s.wordWrap })),
  setShowInvisibles: (show) => set({ showInvisibles: show }),
  toggleInvisibles: () => set((s) => ({ showInvisibles: !s.showInvisibles })),
  setLivePreview: (live) => set({ livePreview: live }),
  setFontSize: (size) => set({ fontSize: Math.max(8, Math.min(32, size)) }),
  setFontFamily: (family) => set({ fontFamily: family }),
  setGuideOpen: (open) => set({ guideOpen: open }),
  toggleGuide: () => set((s) => ({ guideOpen: !s.guideOpen })),
  setSettingsOpen: (open) => set({ settingsOpen: open }),
  setShortcutsOpen: (open) => set({ shortcutsOpen: open }),
  setZoom: (zoom) => set({ zoom: Math.max(50, Math.min(200, zoom)) }),
  zoomIn: () => set((s) => ({ zoom: Math.min(200, s.zoom + 10) })),
  zoomOut: () => set((s) => ({ zoom: Math.max(50, s.zoom - 10) })),
  zoomReset: () => set({ zoom: 100 }),
  newDocument: () =>
    set({
      filePath: null,
      content: '',
      savedContent: '',
      lineEnding: 'LF',
      previewHtml: ''
    })
}))
