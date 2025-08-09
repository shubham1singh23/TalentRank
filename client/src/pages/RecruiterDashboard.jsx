import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import DashboardLayout from '../layouts/DashboardLayout'
import PageTransition from '../components/PageTransition'

export default function RecruiterDashboard() {
  const { token, API_URL, user } = useAuth()
  const [message, setMessage] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get(`${API_URL}/recruiter-dashboard`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setMessage(res.data.message)
    }
    fetchData().catch(() => setMessage('Failed to load'))
  }, [token, API_URL])

  return (
    <DashboardLayout>
      <PageTransition>
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-semibold">Recruiter Dashboard</h1>
            <p className="text-slate-600">{message || `Welcome ${user?.name}`}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[{ title: 'Open Roles', value: '8' }, { title: 'Applicants', value: '124' }, { title: 'Interviews', value: '12' }].map((c) => (
              <div key={c.title} className="card-glass rounded-xl p-4">
                <div className="text-sm text-slate-600">{c.title}</div>
                <div className="mt-2 text-2xl font-bold text-slate-900">{c.value}</div>
              </div>
            ))}
          </div>
          <div className="card-glass rounded-xl p-4">
            <h2 className="text-lg font-semibold">Recent Activity</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              <li>New application received for Senior Backend Engineer</li>
              <li>Interview scheduled with Jane Doe</li>
              <li>Job post 'Frontend Lead' published</li>
            </ul>
          </div>
        </div>
      </PageTransition>
    </DashboardLayout>
  )
} 