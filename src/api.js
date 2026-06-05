const GW = '/api'

async function req(method, path, body, token) {
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers['Authorization'] = `Bearer ${token}`
  const opts = { method, headers }
  if (body) opts.body = JSON.stringify(body)
  try {
    const r = await fetch(GW + path, opts)
    const text = await r.text()
    let data
    try { data = JSON.parse(text) } catch { data = { raw: text } }
    return { ok: r.ok, status: r.status, data }
  } catch (e) {
    return { ok: false, status: 0, data: { message: 'Network error: ' + e.message } }
  }
}

export const api = {
  register:        (b)       => req('POST', '/v1/register', b),
  login:           (b)       => req('POST', '/v1/login', b),
  loginOAuth:      (b)       => req('POST', '/v1/login/oauth', b),
  logout:          (tok, refreshTok) => req('POST', '/v1/logout', { refresh_token: refreshTok || '' }, tok),
  refreshToken:    (b, tok)  => req('POST', '/v1/token/refresh', b, tok),
  forgotPassword:  (b)       => req('POST', '/v1/forgot-password', b),
  resetPassword:   (id, b)   => req('PUT',  `/v1/reset-password/${id}`, b),
  getProfile:      (tok)     => req('GET',  '/v1/profile', null, tok),
  updateProfile:   (b, tok)  => req('PUT',  '/v1/profile', b, tok),
  health:          ()        => req('GET',  '/health'),
}
