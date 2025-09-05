"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"

export function SiteHeader() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('token')
      setIsAuthenticated(!!token)
      setLoading(false)
    }

    checkAuth()

    window.addEventListener('storage', checkAuth)
    return () => window.removeEventListener('storage', checkAuth)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    setIsAuthenticated(false)
    window.location.href = '/'
  }

  if (loading) {
    return (
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex h-7 max-w-6xl items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <img src="/book.png" alt="BookX Logo" className="w-6 h-6" />
            <span className="font-semibold">BookX</span>
          </Link>
          <div className="w-20 h-8 bg-gray-200 animate-pulse rounded" />
        </div>
        <div className="h-0.5 w-full bg-teal-600/70" />
      </header>
    )
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex mb-4 pt-4 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <img src="/book.png" alt="BookX Logo" className="w-6 h-6" />
          <span className="font-semibold">BookX</span>
        </Link>

        <nav className="flex items-center gap-2">
          {isAuthenticated ? (
            <>
              <Link href="/dashboard">
                <Button className="bg-teal-600 text-white hover:bg-teal-700">
                  Dashboard
                </Button>
              </Link>
              <Button
                variant="ghost"
                className="text-foreground"
                onClick={handleLogout}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" className="text-foreground">
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button className="bg-teal-600 text-white hover:bg-teal-700">
                  Register
                </Button>
              </Link>
            </>
          )}
        </nav>
      </div>
      <div className="h-0.5 w-full bg-teal-600/70" />
    </header>
  )
}