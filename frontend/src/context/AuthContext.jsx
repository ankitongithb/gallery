import { createContext, useContext, useState, useCallback } from 'react'
import { login as apiLogin, register as apiRegister } from '../api'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('vault_user')
      return stored ? JSON.parse(stored) : null
    } catch {
      return null
    }
  })

  const loginUser = useCallback(async (credentials) => {
    const res = await apiLogin(credentials)
    const { token, name, email, id } = res.data
    localStorage.setItem('vault_token', token)
    localStorage.setItem('vault_user', JSON.stringify({ name, email, id }))
    setUser({ name, email, id })
    return res.data
  }, [])

  const registerUser = useCallback(async (data) => {
    const res = await apiRegister(data)
    const { token, name, email, id } = res.data
    localStorage.setItem('vault_token', token)
    localStorage.setItem('vault_user', JSON.stringify({ name, email, id }))
    setUser({ name, email, id })
    return res.data
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('vault_token')
    localStorage.removeItem('vault_user')
    setUser(null)
  }, [])

  const updateUser = useCallback((data) => {
    const updated = { ...user, ...data }
    localStorage.setItem('vault_user', JSON.stringify(updated))
    setUser(updated)
  }, [user])

  return (
    <AuthContext.Provider value={{ user, loginUser, registerUser, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
