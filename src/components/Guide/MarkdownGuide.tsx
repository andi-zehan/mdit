import { useAppStore } from '../../store/appStore'
import { guideItems, GuideItem } from './guideItems'
import { applyGuideItem } from '../../utils/markdown'

export function MarkdownGuide() {
  const editorView = useAppStore((s) => s.editorView)
  const toggleGuide = useAppStore((s) => s.toggleGuide)

  const handleClick = (item: GuideItem) => {
    if (!editorView) return
    applyGuideItem(editorView, item)
  }

  return (
    <div
      style={{
        background: 'var(--guide-bg)',
        borderTop: '1px solid var(--border-color)',
        flexShrink: 0,
        maxHeight: 160,
        overflow: 'auto'
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '4px 12px',
          fontSize: 11,
          fontWeight: 600,
          color: 'var(--text-secondary)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          borderBottom: '1px solid var(--border-color)',
        }}
      >
        <span>Markdown Guide</span>
        <button
          onClick={toggleGuide}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            fontSize: 14,
            padding: '0 4px',
            lineHeight: 1,
          }}
          title="Close guide"
        >
          ×
        </button>
      </div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 4,
          padding: '6px 12px',
        }}
      >
        {guideItems.map((item) => (
          <button
            key={item.label}
            onClick={() => handleClick(item)}
            title={item.hint}
            style={{
              background: 'var(--guide-item-bg)',
              border: '1px solid var(--border-color)',
              borderRadius: 4,
              padding: '4px 10px',
              fontSize: 12,
              color: 'var(--text-primary)',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              transition: 'background 0.1s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--guide-item-hover)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--guide-item-bg)')}
          >
            <span>{item.label}</span>
            <code
              style={{
                fontFamily: "'JetBrains Mono', 'Fira Code', 'Consolas', monospace",
                fontSize: 11,
                color: 'var(--text-secondary)',
                background: 'var(--bg-secondary)',
                padding: '1px 5px',
                borderRadius: 3
              }}
            >
              {item.syntax}
            </code>
          </button>
        ))}
      </div>
    </div>
  )
}
