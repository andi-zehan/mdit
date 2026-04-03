import { useEffect } from 'react'
import { useAppStore } from '../store/appStore'
import { basename } from '../utils/path'

export function useDocumentActions() {
  useEffect(() => {
    const api = window.api
    const cleanups: (() => void)[] = []

    const updateTitle = () => {
      const state = useAppStore.getState()
      const name = state.filePath ? basename(state.filePath) : 'Untitled'
      const dirty = state.content !== state.savedContent ? ' *' : ''
      api.setTitle(`mdit — ${name}${dirty}`)
    }

    // Update title when content or path changes
    const unsub = useAppStore.subscribe((state, prev) => {
      if (
        state.filePath !== prev.filePath ||
        state.content !== prev.content ||
        state.savedContent !== prev.savedContent
      ) {
        updateTitle()
      }
    })

    // Check dirty before destructive actions
    const checkDirty = async (): Promise<boolean> => {
      const state = useAppStore.getState()
      if (state.content === state.savedContent) return true

      const result = await api.showUnsavedDialog()
      if (result === 'cancel') return false
      if (result === 'save') {
        const saved = await saveFile()
        return saved
      }
      return true // discard
    }

    const saveFile = async (): Promise<boolean> => {
      const state = useAppStore.getState()
      let path = state.filePath
      if (!path) {
        path = await api.saveFileDialog()
        if (!path) return false
      }
      await api.saveFile(path, state.content, state.lineEnding)
      useAppStore.getState().setFilePath(path)
      useAppStore.getState().setSavedContent(state.content)
      await api.addRecentFile(path)
      updateTitle()
      return true
    }

    const openFile = async (filePath?: string) => {
      const canProceed = await checkDirty()
      if (!canProceed) return

      const path = filePath || (await api.openFileDialog())
      if (!path) return

      const { content, lineEnding } = await api.readFile(path)
      const store = useAppStore.getState()
      store.setFilePath(path)
      store.setContent(content)
      store.setSavedContent(content)
      store.setLineEnding(lineEnding as 'LF' | 'CRLF')

      // Set editor content
      const view = store.editorView
      if (view) {
        view.dispatch({
          changes: { from: 0, to: view.state.doc.length, insert: content }
        })
      }

      await api.addRecentFile(path)
      store.triggerPreviewRefresh()
      updateTitle()
    }

    // Menu: New
    cleanups.push(
      api.onMenuEvent('menu:new', async () => {
        const canProceed = await checkDirty()
        if (!canProceed) return

        const store = useAppStore.getState()
        store.newDocument()
        const view = store.editorView
        if (view) {
          view.dispatch({
            changes: { from: 0, to: view.state.doc.length, insert: '' }
          })
        }
        store.triggerPreviewRefresh()
        updateTitle()
      })
    )

    // Menu: Open
    cleanups.push(api.onMenuEvent('menu:open', () => openFile()))
    cleanups.push(
      api.onMenuEvent('menu:open-recent', (filePath) => openFile(filePath as string))
    )

    // Menu: Save
    cleanups.push(api.onMenuEvent('menu:save', () => saveFile()))

    // Menu: Save As
    cleanups.push(
      api.onMenuEvent('menu:save-as', async () => {
        const state = useAppStore.getState()
        const path = await api.saveFileDialog(state.filePath || undefined)
        if (!path) return
        await api.saveFile(path, state.content, state.lineEnding)
        useAppStore.getState().setFilePath(path)
        useAppStore.getState().setSavedContent(state.content)
        await api.addRecentFile(path)
        updateTitle()
      })
    )

    // Close protection
    cleanups.push(
      api.onBeforeClose(async () => {
        const canClose = await checkDirty()
        api.confirmClose(canClose)
      })
    )

    // Drag and drop file opening
    const handleDrop = (e: DragEvent) => {
      e.preventDefault()
      e.stopPropagation()
      const files = e.dataTransfer?.files
      if (files && files.length > 0) {
        const file = files[0]
        if (file.name.endsWith('.md') || file.name.endsWith('.markdown')) {
          openFile(file.path)
        }
      }
    }

    const handleDragOver = (e: DragEvent) => {
      e.preventDefault()
      e.stopPropagation()
    }

    document.addEventListener('drop', handleDrop)
    document.addEventListener('dragover', handleDragOver)

    // Initial title
    updateTitle()

    return () => {
      unsub()
      cleanups.forEach((fn) => fn())
      document.removeEventListener('drop', handleDrop)
      document.removeEventListener('dragover', handleDragOver)
    }
  }, [])
}
