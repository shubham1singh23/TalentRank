import React, { useEffect, useState } from 'react'
import { Bars3Icon } from '@heroicons/react/24/outline'
import Logo from './Logo'
import { useAuth } from '../context/AuthContext'

export default function Navbar({ onToggleSidebar }) {
  const [scrolled, setScrolled] = useState(false)
  const { user, logout } = useAuth()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`sticky top-0 z-40 w-full backdrop-blur border-b border-white/30 bg-white/60 ${scrolled ? 'shadow-md' : ''}`}>
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-14 items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="md:hidden p-2 rounded-lg hover:bg-slate-100" onClick={onToggleSidebar} aria-label="Toggle Menu">
              <Bars3Icon className="h-6 w-6 text-slate-600" />
            </button>
            <Logo size={32} />
          </div>
          <div className="flex items-center gap-3">
            {user && <span className="hidden sm:block text-sm text-slate-700">Hi, {user.name}</span>}
            <button onClick={logout} className="btn-primary py-1.5 px-3">Logout</button>
          </div>
        </div>
      </div>
    </header>
  )
} 