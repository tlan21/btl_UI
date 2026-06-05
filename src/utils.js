export function decodeJWT(token) {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const pad = (s) => s + '='.repeat((4 - s.length % 4) % 4)
    const payload = JSON.parse(atob(pad(parts[1].replace(/-/g, '+').replace(/_/g, '/'))))
    return payload
  } catch {
    return null
  }
}

export function tokenTTL(token) {
  const claims = decodeJWT(token)
  if (!claims || !claims.exp) return null
  const remaining = claims.exp * 1000 - Date.now()
  return remaining
}

export function formatTTL(ms) {
  if (ms <= 0) return 'Hết hạn'
  const s = Math.floor(ms / 1000)
  if (s < 60) return `${s}s`
  const m = Math.floor(s / 60)
  const sec = s % 60
  return `${m}m ${sec}s`
}

export function fmtTS(exp) {
  return new Date(exp * 1000).toLocaleString('vi-VN')
}

export function prettyJSON(obj) {
  return JSON.stringify(obj, null, 2)
}
