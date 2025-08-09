import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import RecruiterDashboard from './pages/RecruiterDashboard'
import ApplicantDashboard from './pages/ApplicantDashboard'
import PrivateRoute from './components/PrivateRoute'

export default function App() {
  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/recruiter"
          element={
            <PrivateRoute roles={['recruiter']}>
              <RecruiterDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/applicant"
          element={
            <PrivateRoute roles={['jobApplicant']}>
              <ApplicantDashboard />
            </PrivateRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
} 