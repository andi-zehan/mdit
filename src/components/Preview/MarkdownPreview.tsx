import { useEffect, useRef, useMemo } from 'react'
import { EditorView } from '@codemirror/view'
import { useAppStore } from '../../store/appStore'
import { createRenderer } from './renderer'
import { resolveRelativeFileUrl } from '../../utils/path'

function findClosestSourceLineElement(
  container: HTMLDivElement,
  sourceLine: number
): HTMLElement | null {
  const elements = Array.from(
    container.querySelectorAll<HTMLElement>('[data-source-line]')
  )

  let fallback: HTMLElement | null = elements[0] ?? null
  for (const element of elements) {
    const value = Number(element.dataset.sourceLine)
    if (!Number.isFinite(value)) continue
    if (value > sourceLine) break
    fallback = element
  }

  return fallback
}

function getTopVisiblePreviewSourceLine(container: HTMLDivElement): number | null {
  const threshold = container.scrollTop + 4
  const elements = Array.from(
    container.querySelectorAll<HTMLElement>('[data-source-line]')
  )

  for (const element of elements) {
    const sourceLine = Number(element.dataset.sourceLine)
    if (!Number.isFinite(sourceLine)) continue
    if (element.offsetTop + element.offsetHeight >= threshold) {
      return sourceLine
    }
  }

  const lastElement = elements.at(-1)
  if (!lastElement) return null

  const lastSourceLine = Number(lastElement.dataset.sourceLine)
  return Number.isFinite(lastSourceLine) ? lastSourceLine : null
}

export function MarkdownPreview() {
  const content = useAppStore((s) => s.content)
  const previewTrigger = useAppStore((s) => s.previewTrigger)
  const livePreview = useAppStore((s) => s.livePreview)
  const setPreviewHtml = useAppStore((s) => s.setPreviewHtml)
  const filePath = useAppStore((s) => s.filePath)
  const editorView = useAppStore((s) => s.editorView)
  const containerRef = useRef<HTMLDivElement>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const syncSourceRef = useRef<'editor' | 'preview' | null>(null)
  const syncResetRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const md = useMemo(() => createRenderer(), [])

  const markSyncSource = (source: 'editor' | 'preview') => {
    syncSourceRef.current = source
    if (syncResetRef.current) {
      clearTimeout(syncResetRef.current)
    }

    syncResetRef.current = setTimeout(() => {
      if (syncSourceRef.current === source) {
        syncSourceRef.current = null
      }
    }, 80)
  }

  const renderMarkdown = () => {
    const html = md.render(content)
    const resolvedHtml = filePath
      ? html.replace(
          /src="(?!https?:\/\/|data:)([^"]+)"/g,
          (_match, imagePath) => `src="${resolveRelativeFileUrl(filePath, imagePath)}"`
        )
      : html
    setPreviewHtml(resolvedHtml)
  }

  // Manual refresh trigger
  useEffect(() => {
    renderMarkdown()
  }, [previewTrigger])

  // Live preview with debounce
  useEffect(() => {
    if (!livePreview) return

    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      renderMarkdown()
    }, 300)

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [content, livePreview])

  // Render once on mount
  useEffect(() => {
    renderMarkdown()
  }, [])

  const previewHtml = useAppStore((s) => s.previewHtml)

  // Handle external links
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const link = target.closest('a')
      if (link) {
        e.preventDefault()
        const href = link.getAttribute('href')
        if (href && (href.startsWith('http://') || href.startsWith('https://'))) {
          window.api.openExternal(href)
        }
      }
    }

    container.addEventListener('click', handleClick)
    return () => container.removeEventListener('click', handleClick)
  }, [previewHtml])

  useEffect(() => {
    if (!editorView || !containerRef.current) return

    const previewContainer = containerRef.current
    const editorScroller = editorView.scrollDOM
    let editorRaf = 0
    let previewRaf = 0

    const syncPreviewToEditor = () => {
      if (!previewContainer || syncSourceRef.current === 'preview') return

      const firstVisibleBlock = editorView.viewportLineBlocks[0]
      if (!firstVisibleBlock) return

      const sourceLine = Math.max(editorView.state.doc.lineAt(firstVisibleBlock.from).number - 1, 0)
      const target = findClosestSourceLineElement(previewContainer, sourceLine)
      if (!target) return

      markSyncSource('editor')
      previewContainer.scrollTo({ top: target.offsetTop })
    }

    const syncEditorToPreview = () => {
      if (syncSourceRef.current === 'editor') return

      const sourceLine = getTopVisiblePreviewSourceLine(previewContainer)
      if (sourceLine === null) return

      const lineNumber = Math.min(editorView.state.doc.lines, Math.max(sourceLine + 1, 1))
      const position = editorView.state.doc.line(lineNumber).from
      markSyncSource('preview')
      editorView.dispatch({
        effects: EditorView.scrollIntoView(position, { y: 'start', yMargin: 0 })
      })
    }

    const handleEditorScroll = () => {
      if (editorRaf) return
      editorRaf = window.requestAnimationFrame(() => {
        editorRaf = 0
        syncPreviewToEditor()
      })
    }

    const handlePreviewScroll = () => {
      if (previewRaf) return
      previewRaf = window.requestAnimationFrame(() => {
        previewRaf = 0
        syncEditorToPreview()
      })
    }

    editorScroller.addEventListener('scroll', handleEditorScroll, { passive: true })
    previewContainer.addEventListener('scroll', handlePreviewScroll, { passive: true })
    syncPreviewToEditor()

    return () => {
      editorScroller.removeEventListener('scroll', handleEditorScroll)
      previewContainer.removeEventListener('scroll', handlePreviewScroll)
      if (editorRaf) window.cancelAnimationFrame(editorRaf)
      if (previewRaf) window.cancelAnimationFrame(previewRaf)
    }
  }, [editorView, previewHtml])

  useEffect(() => {
    return () => {
      if (syncResetRef.current) {
        clearTimeout(syncResetRef.current)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      style={{
        flex: 1,
        overflow: 'auto',
        padding: '16px 24px',
        background: 'var(--bg-primary)',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontSize: 15,
        lineHeight: 1.6,
        color: 'var(--text-primary)',
      }}
    >
      <div
        className="markdown-preview"
        dangerouslySetInnerHTML={{ __html: previewHtml }}
      />
      <style>{`
        .markdown-preview h1 { font-size: 2em; border-bottom: 1px solid var(--border-color); padding-bottom: 0.3em; margin: 1em 0 0.5em; }
        .markdown-preview h2 { font-size: 1.5em; border-bottom: 1px solid var(--border-color); padding-bottom: 0.3em; margin: 1em 0 0.5em; }
        .markdown-preview h3 { font-size: 1.25em; margin: 1em 0 0.5em; }
        .markdown-preview h4 { font-size: 1em; margin: 1em 0 0.5em; }
        .markdown-preview h5 { font-size: 0.875em; margin: 1em 0 0.5em; }
        .markdown-preview h6 { font-size: 0.85em; margin: 1em 0 0.5em; color: var(--text-secondary); }
        .markdown-preview p { margin: 0.5em 0; }
        .markdown-preview a { color: var(--accent-color); text-decoration: none; }
        .markdown-preview a:hover { text-decoration: underline; }
        .markdown-preview code {
          background: var(--bg-tertiary);
          padding: 2px 6px;
          border-radius: 3px;
          font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace;
          font-size: 0.9em;
        }
        .markdown-preview pre {
          background: var(--bg-secondary);
          padding: 12px 16px;
          border-radius: 6px;
          overflow-x: auto;
          margin: 1em 0;
        }
        .markdown-preview pre code {
          background: none;
          padding: 0;
          font-size: 0.9em;
          line-height: 1.5;
        }
        .markdown-preview blockquote {
          border-left: 4px solid var(--accent-color);
          margin: 1em 0;
          padding: 0.5em 1em;
          color: var(--text-secondary);
          background: var(--bg-secondary);
          border-radius: 0 4px 4px 0;
        }
        .markdown-preview blockquote p { margin: 0.25em 0; }
        .markdown-preview ul, .markdown-preview ol { padding-left: 2em; margin: 0.5em 0; }
        .markdown-preview li { margin: 0.25em 0; }
        .markdown-preview table { border-collapse: collapse; width: 100%; margin: 1em 0; }
        .markdown-preview th, .markdown-preview td {
          border: 1px solid var(--border-color);
          padding: 8px 12px;
          text-align: left;
        }
        .markdown-preview th { background: var(--bg-secondary); font-weight: 600; }
        .markdown-preview tr:nth-child(even) { background: var(--bg-secondary); }
        .markdown-preview hr { border: none; border-top: 1px solid var(--border-color); margin: 2em 0; }
        .markdown-preview img { max-width: 100%; border-radius: 4px; }
        .markdown-preview input[type="checkbox"] { margin-right: 6px; }
        .markdown-preview .task-list-item { list-style: none; margin-left: -1.5em; }
        .markdown-preview .footnote-ref { font-size: 0.75em; vertical-align: super; }
        .markdown-preview .footnotes { border-top: 1px solid var(--border-color); margin-top: 2em; padding-top: 1em; font-size: 0.9em; }
        .markdown-preview .front-matter { background: var(--bg-secondary); border: 1px solid var(--border-color); border-radius: 4px; padding: 8px 12px; margin-bottom: 1em; font-family: monospace; font-size: 0.85em; color: var(--text-secondary); white-space: pre-wrap; }
      `}</style>
    </div>
  )
}
