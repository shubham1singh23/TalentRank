import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'

export default function DashboardLayout({ children }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="min-h-screen">
      <Navbar onToggleSidebar={() => setOpen((v) => !v)} />
      <div className="mx-auto max-w-6xl px-4 grid grid-cols-1 md:grid-cols-[16rem_1fr] gap-6 py-6">
        <Sidebar open={open} onClose={() => setOpen(false)} />
        <main className="space-y-6">
          {children}
        </main>
      </div>
    </div>
  )
} 