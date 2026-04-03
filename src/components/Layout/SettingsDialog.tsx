import { useEffect } from 'react'
import { useAppStore } from '../../store/appStore'

export function SettingsDialog() {
  const theme = useAppStore((s) => s.theme)
  const wordWrap = useAppStore((s) => s.wordWrap)
  const showInvisibles = useAppStore((s) => s.showInvisibles)
  const livePreview = useAppStore((s) => s.livePreview)
  const fontSize = useAppStore((s) => s.fontSize)
  const fontFamily = useAppStore((s) => s.fontFamily)
  const guideOpen = useAppStore((s) => s.guideOpen)
  const setTheme = useAppStore((s) => s.setTheme)
  const setWordWrap = useAppStore((s) => s.setWordWrap)
  const setShowInvisibles = useAppStore((s) => s.setShowInvisibles)
  const setLivePreview = useAppStore((s) => s.setLivePreview)
  const setFontSize = useAppStore((s) => s.setFontSize)
  const setFontFamily = useAppStore((s) => s.setFontFamily)
  const setGuideOpen = useAppStore((s) => s.setGuideOpen)
  const setSettingsOpen = useAppStore((s) => s.setSettingsOpen)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSettingsOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [setSettingsOpen])

  return (
    <div
      onClick={() => setSettingsOpen(false)}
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
          width: 'min(560px, 100%)',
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
            <div style={{ fontSize: 18, fontWeight: 700 }}>Preferences</div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
              App-wide editor and preview settings.
            </div>
          </div>
          <button
            onClick={() => setSettingsOpen(false)}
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
            gap: 16,
            padding: 20
          }}
        >
          <label style={{ display: 'grid', gap: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600 }}>Theme</span>
            <select
              value={theme}
              onChange={(event) => setTheme(event.target.value as 'light' | 'dark')}
              style={{
                padding: '10px 12px',
                borderRadius: 8,
                border: '1px solid var(--border-color)',
                background: 'var(--bg-secondary)',
                color: 'var(--text-primary)'
              }}
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </label>

          <label style={{ display: 'grid', gap: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600 }}>Font Family</span>
            <input
              value={fontFamily}
              onChange={(event) => setFontFamily(event.target.value)}
              style={{
                padding: '10px 12px',
                borderRadius: 8,
                border: '1px solid var(--border-color)',
                background: 'var(--bg-secondary)',
                color: 'var(--text-primary)'
              }}
            />
          </label>

          <label style={{ display: 'grid', gap: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600 }}>Font Size</span>
            <input
              type="number"
              min={8}
              max={32}
              value={fontSize}
              onChange={(event) => setFontSize(Number(event.target.value))}
              style={{
                padding: '10px 12px',
                borderRadius: 8,
                border: '1px solid var(--border-color)',
                background: 'var(--bg-secondary)',
                color: 'var(--text-primary)'
              }}
            />
          </label>

          <label style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <input
              type="checkbox"
              checked={wordWrap}
              onChange={(event) => setWordWrap(event.target.checked)}
            />
            <span>Enable word wrap</span>
          </label>

          <label style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <input
              type="checkbox"
              checked={showInvisibles}
              onChange={(event) => setShowInvisibles(event.target.checked)}
            />
            <span>Show invisible characters</span>
          </label>

          <label style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <input
              type="checkbox"
              checked={livePreview}
              onChange={(event) => setLivePreview(event.target.checked)}
            />
            <span>Auto-refresh preview while typing</span>
          </label>

          <label style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <input
              type="checkbox"
              checked={guideOpen}
              onChange={(event) => setGuideOpen(event.target.checked)}
            />
            <span>Show Markdown guide by default</span>
          </label>
        </div>
      </div>
    </div>
  )
}
