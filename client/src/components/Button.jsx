import React from 'react'

export default function Button({ children, className = '', loading = false, ...props }) {
  return (
    <button
      className={`btn-primary ${className} ${loading ? 'opacity-80 cursor-not-allowed' : ''}`}
      disabled={loading || props.disabled}
      {...props}
    >
      <span className="inline-flex items-center gap-2">
        {children}
      </span>
    </button>
  )
} 