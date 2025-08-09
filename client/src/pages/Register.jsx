import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { EnvelopeIcon, LockClosedIcon, UserIcon, ChevronUpDownIcon, CheckIcon } from '@heroicons/react/24/outline'
import { useAuth } from '../context/AuthContext'
import Input from '../components/Input'
import Button from '../components/Button'
import Logo from '../components/Logo'
import PageTransition from '../components/PageTransition'

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum(['recruiter', 'jobApplicant'])
})

export default function Register() {
  const { register: registerUser } = useAuth()
  const navigate = useNavigate()
  const { register, handleSubmit, setValue, watch, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { role: 'jobApplicant' }
  })
  const [error, setError] = React.useState(null)
  const [open, setOpen] = React.useState(false)
  const role = watch('role')

  const onSubmit = async (data) => {
    setError(null)
    try {
      const user = await registerUser(data.name, data.email, data.password, data.role)
      navigate(user.role === 'recruiter' ? '/recruiter' : '/applicant')
    } catch (err) {
      setError(err?.response?.data?.message || 'Registration failed')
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
            <h1 className="text-2xl font-semibold tracking-tight">Create your account</h1>
            <p className="text-slate-600">Join TalentRank and get started</p>
          </div>
          <form noValidate onSubmit={handleSubmit(onSubmit)} className="card-glass rounded-2xl p-6 space-y-4">
            {error && <div className="rounded-lg bg-red-50 text-red-700 px-3 py-2 text-sm">{error}</div>}
            <Input label="Full name" icon={UserIcon} placeholder="John Doe" error={errors.name?.message} {...register('name')} />
            <Input label="Email" type="email" icon={EnvelopeIcon} placeholder="you@example.com" error={errors.email?.message} {...register('email')} />
            <Input label="Password" type="password" icon={LockClosedIcon} placeholder="••••••••" error={errors.password?.message} {...register('password')} />
            <div className="w-full">
              <label className="label">Role</label>
              <div className="relative">
                <button type="button" onClick={() => setOpen((v) => !v)} className="input w-full flex items-center justify-between">
                  <span className="capitalize">{role === 'recruiter' ? 'Recruiter' : 'Job Applicant'}</span>
                  <ChevronUpDownIcon className={`h-5 w-5 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`} />
                </button>
                <div className={`absolute z-10 mt-2 w-full overflow-hidden rounded-lg border border-slate-200 bg-white shadow-md transition-all duration-200 ${open ? 'max-h-40 opacity-100' : 'pointer-events-none max-h-0 opacity-0'}`}>
                  <ul className="py-1">
                    {[
                      { value: 'recruiter', label: 'Recruiter' },
                      { value: 'jobApplicant', label: 'Job Applicant' },
                    ].map((opt) => (
                      <li key={opt.value}>
                        <button
                          type="button"
                          onClick={() => { setValue('role', opt.value, { shouldValidate: true }); setOpen(false); }}
                          className={`flex w-full items-center justify-between px-3 py-2 text-left hover:bg-slate-100 ${role === opt.value ? 'text-primary' : 'text-slate-700'}`}
                        >
                          <span>{opt.label}</span>
                          {role === opt.value && <CheckIcon className="h-5 w-5" />}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {errors.role && <p className="mt-1 text-xs text-red-600">{errors.role.message}</p>}
            </div>
            <Button type="submit" loading={isSubmitting} className="w-full py-2.5">Create account</Button>
          </form>
          <p className="text-center text-sm text-slate-600">
            Already have an account? <Link className="link" to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </PageTransition>
  )
} 