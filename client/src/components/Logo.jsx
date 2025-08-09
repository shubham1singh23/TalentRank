import React from 'react'
import logo from '../assets/logo.svg'

export default function Logo({ size = 36, text = true }) {
  return (
    <div className="flex items-center gap-2">
      <img src={logo} alt="TalentRank" style={{ height: size }} />
      {text && <span className="sr-only">TalentRank</span>}
    </div>
  )
} 