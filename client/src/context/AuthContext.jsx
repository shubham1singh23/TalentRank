import React, { createContext, useContext, useEffect, useState } from 'react'
import axios from 'axios'

const AuthContext = createContext(null)

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/auth'

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedToken = localStorage.getItem('token')
    const storedUser = localStorage.getItem('user')
    if (storedToken && storedUser) {
      setToken(storedToken)
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const saveAuth = (tokenValue, userValue) => {
    setToken(tokenValue)
    setUser(userValue)
    localStorage.setItem('token', tokenValue)
    localStorage.setItem('user', JSON.stringify(userValue))
  }

  const login = async (email, password) => {
    const res = await axios.post(`${API_URL}/login`, { email, password })
    saveAuth(res.data.token, res.data.user)
    return res.data.user
  }

  const register = async (name, email, password, role) => {
    const res = await axios.post(`${API_URL}/register`, { name, email, password, role })
    saveAuth(res.data.token, res.data.user)
    return res.data.user
  }

  const logout = () => {
    setToken(null)
    setUser(null)
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  const value = { token, user, loading, login, register, logout, API_URL }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
} 