import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { authApi } from '../lib/api'
import { AuthContext } from './AuthContext'

const TOKEN_KEY = 'northgate.auth.token'

function readStoredToken() {
  try {
    return window.localStorage.getItem(TOKEN_KEY) || ''
  } catch {
    return ''
  }
}

function storeToken(token) {
  try {
    if (token) {
      window.localStorage.setItem(TOKEN_KEY, token)
    } else {
      window.localStorage.removeItem(TOKEN_KEY)
    }
  } catch {
    // The app still works for this tab when storage is unavailable.
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(readStoredToken)
  const [user, setUser] = useState(null)
  const [session, setSession] = useState(null)
  const initializing = Boolean(token && !user)

  useEffect(() => {
    if (!token) return undefined

    let active = true

    authApi
      .me(token)
      .then((data) => {
        if (!active) return
        setUser(data.user)
        setSession(data.session)
      })
      .catch(() => {
        if (!active) return
        storeToken(null)
        setUser(null)
        setSession(null)
        setToken(null)
      })

    return () => {
      active = false
    }
  }, [token])

  const applyAuth = useCallback((data) => {
    storeToken(data.token)
    setUser(data.user)
    setToken(data.token)
  }, [])

  const login = useCallback(
    async (credentials) => {
      const data = await authApi.login(credentials)
      applyAuth(data)
      return data
    },
    [applyAuth],
  )

  const register = useCallback(
    async (details) => {
      const data = await authApi.register(details)
      applyAuth(data)
      return data
    },
    [applyAuth],
  )

  const logout = useCallback(async () => {
    const activeToken = token

    storeToken(null)
    setToken(null)
    setUser(null)
    setSession(null)

    if (activeToken) {
      try {
        await authApi.logout(activeToken)
      } catch {
        // Local credentials are cleared even if the network request fails.
      }
    }
  }, [token])

  const value = useMemo(
    () => ({
      token,
      user,
      session,
      initializing,
      isAuthenticated: Boolean(token && user),
      login,
      register,
      logout,
    }),
    [token, user, session, initializing, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
