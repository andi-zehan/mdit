import { useEffect } from 'react'
import { useAppStore } from '../store/appStore'

export function useMenuEvents() {
  useEffect(() => {
    const api = window.api
    const cleanups: (() => void)[] = []

    // View menu events
    cleanups.push(api.onMenuEvent('menu:refresh-preview', () => {
      useAppStore.getState().triggerPreviewRefresh()
    }))

    cleanups.push(api.onMenuEvent('menu:toggle-word-wrap', () => {
      useAppStore.getState().toggleWordWrap()
    }))

    cleanups.push(api.onMenuEvent('menu:toggle-invisible-chars', () => {
      useAppStore.getState().toggleInvisibles()
    }))

    cleanups.push(api.onMenuEvent('menu:toggle-guide', () => {
      useAppStore.getState().toggleGuide()
    }))

    cleanups.push(api.onMenuEvent('menu:zoom-in', () => {
      useAppStore.getState().zoomIn()
    }))

    cleanups.push(api.onMenuEvent('menu:zoom-out', () => {
      useAppStore.getState().zoomOut()
    }))

    cleanups.push(api.onMenuEvent('menu:zoom-reset', () => {
      useAppStore.getState().zoomReset()
    }))

    cleanups.push(api.onMenuEvent('menu:toggle-theme', () => {
      useAppStore.getState().toggleTheme()
    }))

    cleanups.push(api.onMenuEvent('menu:preferences', () => {
      useAppStore.getState().setSettingsOpen(true)
    }))

    cleanups.push(api.onMenuEvent('menu:find', () => {
      const view = useAppStore.getState().editorView
      if (view) {
        // Trigger CM6 search panel
        import('@codemirror/search').then(({ openSearchPanel }) => {
          openSearchPanel(view)
        })
      }
    }))

    cleanups.push(api.onMenuEvent('menu:replace', () => {
      const view = useAppStore.getState().editorView
      if (view) {
        import('@codemirror/search').then(({ openSearchPanel }) => {
          openSearchPanel(view)
          // The CM6 search panel has a replace mode
        })
      }
    }))

    // Export PDF
    cleanups.push(api.onMenuEvent('menu:export-pdf', async () => {
      const html = useAppStore.getState().previewHtml
      await api.exportPdf(html)
    }))

    // Keyboard shortcuts help
    cleanups.push(api.onMenuEvent('menu:show-shortcuts', () => {
      useAppStore.getState().setShortcutsOpen(true)
    }))

    cleanups.push(api.onMenuEvent('menu:about', () => {
      alert('mdit\n\nA local Markdown editor with split preview, guide, PDF export, and recent files.')
    }))

    return () => cleanups.forEach((fn) => fn())
  }, [])
}
