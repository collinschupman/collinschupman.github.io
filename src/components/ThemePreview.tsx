'use client'

/** Temporary, development-only switch for comparing the light and dark themes. */
export default function ThemePreview() {
  return (
    <button
      type="button"
      onClick={() => {
        const root = document.documentElement
        root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
      }}
      style={{
        position: 'fixed',
        right: '1rem',
        bottom: '5rem',
        zIndex: 70,
        minHeight: 44,
        padding: '0.5rem 1rem',
        background: 'var(--ink)',
        color: 'var(--paper)',
        border: '1px solid var(--paper)',
        borderRadius: 999,
        cursor: 'pointer',
      }}
    >
      Light / Dark
    </button>
  )
}
