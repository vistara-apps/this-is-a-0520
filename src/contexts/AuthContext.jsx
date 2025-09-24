import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  const login = (email, subscriptionTier = 'Creator') => {
    const newUser = {
      userId: Date.now().toString(),
      email,
      subscriptionTier,
      paymentStatus: 'active',
      createdAt: new Date().toISOString()
    }
    setUser(newUser)
  }

  const logout = () => {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}