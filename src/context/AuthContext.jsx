import { createContext, useContext, useState, useCallback } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState({
    accessToken: null,
    refreshToken: null,
    userId: null,
    uuid: null,
  })
  const [page, setPage] = useState('login')
  const [pageData, setPageData] = useState(null)

  const navigate = useCallback((p, data = null) => {
    setPageData(data)
    setPage(p)
  }, [])

  const setTokens = useCallback((data) => {
    setAuth({
      accessToken: data.access_token || null,
      refreshToken: data.refresh_token || null,
      userId: data.user_id || null,
      uuid: data.uuid || null,
    })
  }, [])

  const clearAuth = useCallback(() => {
    setAuth({ accessToken: null, refreshToken: null, userId: null, uuid: null })
    setPage('login')
    setPageData(null)
  }, [])

  return (
    <AuthContext.Provider value={{ auth, setTokens, clearAuth, page, navigate, pageData }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
