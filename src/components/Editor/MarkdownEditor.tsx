import { useRef, useEffect } from 'react'
import { EditorView } from '@codemirror/view'
import { EditorState, StateEffect } from '@codemirror/state'
import { useAppStore } from '../../store/appStore'
import { createExtensions } from './extensions'

export function MarkdownEditor() {
  const containerRef = useRef<HTMLDivElement>(null)
  const viewRef = useRef<EditorView | null>(null)
  const setContent = useAppStore((s) => s.setContent)
  const setCursor = useAppStore((s) => s.setCursor)
  const setEditorView = useAppStore((s) => s.setEditorView)
  const wordWrap = useAppStore((s) => s.wordWrap)
  const showInvisibles = useAppStore((s) => s.showInvisibles)
  const fontSize = useAppStore((s) => s.fontSize)
  const fontFamily = useAppStore((s) => s.fontFamily)
  const theme = useAppStore((s) => s.theme)

  // Initialize editor
  useEffect(() => {
    if (!containerRef.current) return

    const extensions = createExtensions({
      theme,
      wordWrap,
      showInvisibles,
      fontSize,
      fontFamily,
      onContentChange: (content) => setContent(content),
      onCursorChange: (line, col) => setCursor(line, col)
    })

    const state = EditorState.create({
      doc: useAppStore.getState().content,
      extensions
    })

    const view = new EditorView({
      state,
      parent: containerRef.current
    })

    viewRef.current = view
    setEditorView(view)

    return () => {
      view.destroy()
      viewRef.current = null
      setEditorView(null)
    }
  }, []) // Only create once

  // Reconfigure extensions when settings change
  useEffect(() => {
    if (!viewRef.current) return

    const extensions = createExtensions({
      theme,
      wordWrap,
      showInvisibles,
      fontSize,
      fontFamily,
      onContentChange: (content) => setContent(content),
      onCursorChange: (line, col) => setCursor(line, col)
    })

    viewRef.current.dispatch({
      effects: StateEffect.reconfigure.of(extensions)
    })
  }, [theme, wordWrap, showInvisibles, fontSize, fontFamily])

  return (
    <div
      ref={containerRef}
      style={{
        flex: 1,
        overflow: 'hidden',
        background: 'var(--bg-primary)'
      }}
    />
  )
}
