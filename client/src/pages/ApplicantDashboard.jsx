import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import DashboardLayout from '../layouts/DashboardLayout'
import PageTransition from '../components/PageTransition'

export default function ApplicantDashboard() {
  const { token, API_URL, user } = useAuth()
  const [message, setMessage] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get(`${API_URL}/applicant-dashboard`, {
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
            <h1 className="text-2xl font-semibold">Applicant Dashboard</h1>
            <p className="text-slate-600">{message || `Welcome ${user?.name}`}</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="card-glass rounded-xl p-5 lg:col-span-2">
              <h2 className="text-lg font-semibold">Recommended for you</h2>
              <div className="mt-3 grid sm:grid-cols-2 gap-3">
                {['Frontend Engineer', 'Data Analyst', 'Mobile Developer', 'Product Designer'].map((job) => (
                  <div key={job} className="rounded-lg border border-slate-200 p-3 hover:shadow-md transition-shadow">
                    <div className="font-medium">{job}</div>
                    <div className="text-sm text-slate-600">TalentRank · Remote</div>
                    <button className="btn-primary mt-3 py-1.5 px-3">View</button>
                  </div>
                ))}
              </div>
            </div>
            <div className="card-glass rounded-xl p-5">
              <h2 className="text-lg font-semibold">Quick Actions</h2>
              <div className="mt-3 space-y-2">
                <button className="btn-primary w-full">Update Profile</button>
                <button className="btn-primary w-full bg-secondary hover:bg-secondary/90">Upload Resume</button>
              </div>
            </div>
          </div>
        </div>
      </PageTransition>
    </DashboardLayout>
  )
} 