import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { EnvelopeIcon, LockClosedIcon } from '@heroicons/react/24/outline'
import { useAuth } from '../context/AuthContext'
import Input from '../components/Input'
import Button from '../components/Button'
import Logo from '../components/Logo'
import PageTransition from '../components/PageTransition'

const schema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters')
})

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) })
  const [error, setError] = React.useState(null)

  const onSubmit = async (data) => {
    setError(null)
    try {
      const user = await login(data.email, data.password)
      navigate(user.role === 'recruiter' ? '/recruiter' : '/applicant')
    } catch (err) {
      setError(err?.response?.data?.message || 'Invalid email or password')
    }
  }

  return (
    <PageTransition>
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center">
              <Logo size={40} />
            </div>
            <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
            <p className="text-slate-600">Sign in to your TalentRank account</p>
          </div>
          <form noValidate onSubmit={handleSubmit(onSubmit)} className="card-glass rounded-2xl p-6 space-y-4">
            {error && <div className="rounded-lg bg-red-50 text-red-700 px-3 py-2 text-sm">{error}</div>}
            <Input label="Email" type="email" icon={EnvelopeIcon} placeholder="you@example.com" error={errors.email?.message} {...register('email')} />
            <Input label="Password" type="password" icon={LockClosedIcon} placeholder="••••••••" error={errors.password?.message} {...register('password')} />
            <Button type="submit" loading={isSubmitting} className="w-full py-2.5">Sign in</Button>
          </form>
          <p className="text-center text-sm text-slate-600">
            Don&apos;t have an account? <Link className="link" to="/register">Create one</Link>
          </p>
        </div>
      </div>
    </PageTransition>
  )
} 