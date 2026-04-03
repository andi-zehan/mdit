import { useEffect } from 'react'
import { useAppStore } from './store/appStore'
import { SplitPane } from './components/Layout/SplitPane'
import { StatusBar } from './components/Layout/StatusBar'
import { SettingsDialog } from './components/Layout/SettingsDialog'
import { ShortcutsDialog } from './components/Layout/ShortcutsDialog'
import { MarkdownEditor } from './components/Editor/MarkdownEditor'
import { MarkdownPreview } from './components/Preview/MarkdownPreview'
import { MarkdownGuide } from './components/Guide/MarkdownGuide'
import { useMenuEvents } from './hooks/useMenuEvents'
import { useDocumentActions } from './hooks/useDocumentActions'

export default function App() {
  const theme = useAppStore((s) => s.theme)
  const guideOpen = useAppStore((s) => s.guideOpen)
  const settingsOpen = useAppStore((s) => s.settingsOpen)
  const shortcutsOpen = useAppStore((s) => s.shortcutsOpen)
  const zoom = useAppStore((s) => s.zoom)

  // Load persisted settings on mount
  useEffect(() => {
    const loadSettings = async () => {
      const api = window.api
      const savedTheme = await api.getSetting('theme', 'light')
      const savedWordWrap = await api.getSetting('wordWrap', true)
      const savedShowInvisibles = await api.getSetting('showInvisibles', false)
      const savedLivePreview = await api.getSetting('livePreviewEnabled', true)
      const savedFontSize = await api.getSetting('fontSize', 14)
      const savedFontFamily = await api.getSetting(
        'fontFamily',
        "'JetBrains Mono', 'Fira Code', 'Consolas', monospace"
      )
      const savedGuideOpen = await api.getSetting('guideOpen', true)

      const store = useAppStore.getState()
      store.setTheme(savedTheme as 'light' | 'dark')
      store.setWordWrap(savedWordWrap as boolean)
      store.setShowInvisibles(savedShowInvisibles as boolean)
      store.setLivePreview(savedLivePreview as boolean)
      store.setFontSize(savedFontSize as number)
      store.setFontFamily(savedFontFamily as string)
      store.setGuideOpen(savedGuideOpen as boolean)
    }
    loadSettings()
  }, [])

  // Persist settings when they change
  useEffect(() => {
    const unsub = useAppStore.subscribe((state, prev) => {
      const api = window.api
      if (state.theme !== prev.theme) api.setSetting('theme', state.theme)
      if (state.wordWrap !== prev.wordWrap) api.setSetting('wordWrap', state.wordWrap)
      if (state.showInvisibles !== prev.showInvisibles)
        api.setSetting('showInvisibles', state.showInvisibles)
      if (state.livePreview !== prev.livePreview)
        api.setSetting('livePreviewEnabled', state.livePreview)
      if (state.fontSize !== prev.fontSize) api.setSetting('fontSize', state.fontSize)
      if (state.fontFamily !== prev.fontFamily) api.setSetting('fontFamily', state.fontFamily)
      if (state.guideOpen !== prev.guideOpen) api.setSetting('guideOpen', state.guideOpen)
    })
    return unsub
  }, [])

  // Set data-theme attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  // Set up menu event handlers and document actions
  useMenuEvents()
  useDocumentActions()

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        transform: `scale(${zoom / 100})`,
        transformOrigin: 'top left',
        width: `${10000 / zoom}%`,
        minHeight: `${10000 / zoom}vh`
      }}
    >
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        <SplitPane
          left={<MarkdownEditor />}
          right={<MarkdownPreview />}
        />
        {guideOpen && <MarkdownGuide />}
      </div>
      <StatusBar />
      {settingsOpen && <SettingsDialog />}
      {shortcutsOpen && <ShortcutsDialog />}
    </div>
  )
}
