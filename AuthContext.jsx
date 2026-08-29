import React, { createContext, useState, useContext, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for saved session
    const savedUser = sessionStorage.getItem('currentUser')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const register = (userData) => {
    const users = JSON.parse(localStorage.getItem('platformUsers') || '[]')
    
    // Check if phone already exists
    const phoneExists = users.some(u => u.phone === userData.phone)
    if (phoneExists) {
      throw new Error('رقم الهاتف مسجل بالفعل')
    }

    // Generate username and password
    const username = generateUsername(userData.name)
    const password = generatePassword()
    
    const newUser = {
      ...userData,
      username,
      password,
      id: Date.now(),
      createdAt: new Date().toISOString()
    }

    users.push(newUser)
    localStorage.setItem('platformUsers', JSON.stringify(users))
    
    return newUser
  }

  const login = (username, password) => {
    const users = JSON.parse(localStorage.getItem('platformUsers') || '[]')
    const user = users.find(u => u.username === username && u.password === password)
    
    if (!user) {
      throw new Error('بيانات الدخول غير صحيحة')
    }

    setUser(user)
    sessionStorage.setItem('currentUser', JSON.stringify(user))
    return user
  }

  const logout = () => {
    setUser(null)
    sessionStorage.removeItem('currentUser')
  }

  const generateUsername = (name) => {
    const cleanName = name.trim().replace(/\s+/g, '')
    const prefix = cleanName.substring(0, 3).toLowerCase()
    const randomNum = Math.floor(Math.random() * 900 + 100)
    return `${prefix}${randomNum}`
  }

  const generatePassword = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%'
    let password = ''
    for (let i = 0; i < 10; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return password
  }

  const value = {
    user,
    loading,
    register,
    login,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}