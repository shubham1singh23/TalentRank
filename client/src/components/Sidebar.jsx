import React from 'react'
import { NavLink } from 'react-router-dom'
import { HomeIcon, BriefcaseIcon, UserIcon } from '@heroicons/react/24/outline'
import { useAuth } from '../context/AuthContext'

export default function Sidebar({ open, onClose }) {
  const { user } = useAuth()
  const links = user?.role === 'recruiter'
    ? [
      { to: '/recruiter', label: 'Overview', icon: HomeIcon },
      { to: '/recruiter', label: 'Jobs', icon: BriefcaseIcon },
      { to: '/recruiter', label: 'Applicants', icon: UserIcon },
    ]
    : [
      { to: '/applicant', label: 'Overview', icon: HomeIcon },
      { to: '/applicant', label: 'My Applications', icon: BriefcaseIcon },
      { to: '/applicant', label: 'Profile', icon: UserIcon },
    ]

  return (
    <aside className={`fixed md:static inset-y-0 left-0 z-30 w-64 transform bg-white/70 backdrop-blur border-r border-white/30 p-4 transition-transform duration-200 ${open ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
      <nav className="space-y-1">
        {links.map((l) => (
          <NavLink
            key={l.label}
            to={l.to}
            onClick={onClose}
            className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${isActive ? 'bg-secondary/10 text-primary' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            <l.icon className="h-5 w-5" />
            {l.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
} 