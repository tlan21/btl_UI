import { useEffect } from 'react'
import { createPortal } from 'react-dom'

export default function Toast({ message, type = 'success', onClose, duration = 3000 }) {
  useEffect(() => {
    const t = setTimeout(onClose, duration)
    return () => clearTimeout(t)
  }, [onClose, duration])

  const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'

  return createPortal(
    <div className="toast-container">
      <div className={`toast ${type}`} role="alert">
        <span>{icon}</span>
        <span style={{ flex: 1 }}>{message}</span>
        <button
          onClick={onClose}
          style={{ marginLeft: 8, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)', fontSize: 18, lineHeight: 1, padding: '0 2px', flexShrink: 0 }}
          aria-label="Đóng"
        >×</button>
      </div>
    </div>,
    document.body
  )
}
