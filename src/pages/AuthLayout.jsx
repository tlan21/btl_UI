export default function AuthLayout({ children }) {
  return (
    <div className="auth-wrapper">
      <div className="auth-logo">
        <div className="auth-logo-icon">🔐</div>
        <span className="auth-logo-name">AuthApp</span>
      </div>
      {children}
      <p style={{ marginTop: 24, fontSize: 12, color: 'var(--muted)' }}>
        © 2026 AuthApp. All rights reserved.
      </p>
    </div>
  )
}
