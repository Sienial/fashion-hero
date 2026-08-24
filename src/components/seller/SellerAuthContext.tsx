'use client'
import { createContext, useContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'fh_seller_mock_session'

type SellerAuthContextValue = {
  isLoggedIn: boolean
  loading: boolean
  login: () => void
  logout: () => void
}

const SellerAuthContext = createContext<SellerAuthContextValue | null>(null)

export function SellerAuthProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setIsLoggedIn(window.localStorage.getItem(STORAGE_KEY) === '1')
    setLoading(false)
  }, [])

  const login = () => {
    window.localStorage.setItem(STORAGE_KEY, '1')
    setIsLoggedIn(true)
  }

  const logout = () => {
    window.localStorage.removeItem(STORAGE_KEY)
    setIsLoggedIn(false)
  }

  return (
    <SellerAuthContext.Provider value={{ isLoggedIn, loading, login, logout }}>
      {children}
    </SellerAuthContext.Provider>
  )
}

export function useSellerAuth() {
  const ctx = useContext(SellerAuthContext)
  if (!ctx) throw new Error('useSellerAuth must be used within SellerAuthProvider')
  return ctx
}
