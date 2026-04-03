import { useEffect } from 'react'
import { useAppStore } from '../../store/appStore'
import { shortcutSections } from '../../utils/shortcuts'

export function ShortcutsDialog() {
  const setShortcutsOpen = useAppStore((s) => s.setShortcutsOpen)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShortcutsOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [setShortcutsOpen])

  return (
    <div
      onClick={() => setShortcutsOpen(false)}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.45)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: 24
      }}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        style={{
          width: 'min(760px, 100%)',
          maxHeight: 'min(90vh, 720px)',
          overflow: 'auto',
          background: 'var(--bg-primary)',
          color: 'var(--text-primary)',
          border: '1px solid var(--border-color)',
          borderRadius: 12,
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '18px 20px',
            borderBottom: '1px solid var(--border-color)'
          }}
        >
          <div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>Keyboard Shortcuts</div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
              Learn the shortcuts here, then use them directly in the editor.
            </div>
          </div>
          <button
            onClick={() => setShortcutsOpen(false)}
            style={{
              border: '1px solid var(--border-color)',
              background: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              borderRadius: 8,
              padding: '8px 10px',
              cursor: 'pointer'
            }}
          >
            Close
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 16,
            padding: 20
          }}
        >
          {shortcutSections.map((section) => (
            <section
              key={section.title}
              style={{
                border: '1px solid var(--border-color)',
                borderRadius: 10,
                background: 'var(--bg-secondary)',
                overflow: 'hidden'
              }}
            >
              <div
                style={{
                  padding: '12px 14px',
                  fontSize: 13,
                  fontWeight: 700,
                  borderBottom: '1px solid var(--border-color)'
                }}
              >
                {section.title}
              </div>
              <div style={{ display: 'grid' }}>
                {section.items.map((item) => (
                  <div
                    key={`${section.title}-${item.shortcut}-${item.description}`}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '132px 1fr',
                      gap: 12,
                      padding: '10px 14px',
                      borderBottom: '1px solid var(--border-color)'
                    }}
                  >
                    <code
                      style={{
                        fontFamily: "'JetBrains Mono', 'Fira Code', 'Consolas', monospace",
                        fontSize: 12,
                        fontWeight: 700,
                        color: 'var(--accent-color)'
                      }}
                    >
                      {item.shortcut}
                    </code>
                    <span style={{ fontSize: 13, color: 'var(--text-primary)' }}>
                      {item.description}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
