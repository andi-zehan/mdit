import { useAppStore } from '../../store/appStore'

export function StatusBar() {
  const cursorLine = useAppStore((s) => s.cursorLine)
  const cursorCol = useAppStore((s) => s.cursorCol)
  const lineEnding = useAppStore((s) => s.lineEnding)
  const content = useAppStore((s) => s.content)
  const savedContent = useAppStore((s) => s.savedContent)
  const isDirty = content !== savedContent
  const filePath = useAppStore((s) => s.filePath)

  const fileType = filePath
    ? filePath.endsWith('.markdown')
      ? 'Markdown'
      : 'Markdown'
    : 'Markdown'

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '2px 12px',
        fontSize: 12,
        background: 'var(--status-bg)',
        borderTop: '1px solid var(--border-color)',
        color: 'var(--text-secondary)',
        flexShrink: 0,
        height: 24,
        gap: 16
      }}
    >
      <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
        <span>
          Ln {cursorLine}, Col {cursorCol}
        </span>
        <span>{fileType}</span>
        <span>{lineEnding}</span>
      </div>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
        {isDirty && (
          <span style={{ color: 'var(--dirty-indicator)', fontWeight: 600 }}>
            Unsaved
          </span>
        )}
      </div>
    </div>
  )
}
