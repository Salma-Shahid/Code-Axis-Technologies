import { useState } from 'react'
import { Link } from 'react-router-dom'
import ScrollReveal from '../components/ScrollReveal'
import { EyeIcon, EyeOffIcon } from '../components/Icon'
import { useNotificationStore } from '../store/useStore'

export default function Login() {
  const { showNotification } = useNotificationStore()
  const [form, setForm] = useState({ email: '', password: '', remember: false })
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const newErrors = {}
    if (!form.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Invalid email address'
    if (!form.password) newErrors.password = 'Password is required'
    else if (form.password.length < 6) newErrors.password = 'Password must be at least 6 characters'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) {
      showNotification('Please fix the errors in the form.', 'error')
      return
    }
    showNotification('Login successful! Welcome back.')
  }

  return (
    <section className="py-20 lg:py-28">
      <div className="section-container">
        <div className="max-w-md mx-auto">
          <ScrollReveal>
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
              <p className="text-brand-grey-700 dark:text-brand-grey-400 text-sm">
                Sign in to your Code Axis Technologies account
              </p>
            </div>

            <form onSubmit={handleSubmit} className="p-8 rounded-xl glass-card space-y-5" noValidate>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-1.5">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className={`input-field ${errors.email ? 'border-red-500' : ''}`}
                  autoComplete="email"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={form.password}
                    onChange={handleChange}
                    className={`input-field pr-12 ${errors.password ? 'border-red-500' : ''}`}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-grey-400 hover:text-brand-grey-700 dark:hover:text-brand-grey-400"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                  </button>
                </div>
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    name="remember"
                    checked={form.remember}
                    onChange={handleChange}
                    className="rounded border-brand-grey-400"
                  />
                  Remember me
                </label>
                <a href="#" className="text-sm text-brand-grey-700 dark:text-brand-grey-400 hover:underline">
                  Forgot password?
                </a>
              </div>

              <button type="submit" className="btn-primary w-full">
                Sign In
              </button>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-brand-grey-400/30 dark:border-brand-grey-700" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="px-3 bg-white dark:bg-brand-grey-900 text-brand-grey-400">Or continue with</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button type="button" className="btn-secondary text-sm py-2.5">
                  Google
                </button>
                <button type="button" className="btn-secondary text-sm py-2.5">
                  GitHub
                </button>
              </div>
            </form>

            <p className="text-center text-sm mt-6 text-brand-grey-700 dark:text-brand-grey-400">
              Don&apos;t have an account?{' '}
              <Link to="/signup" className="font-semibold text-brand-black dark:text-brand-white hover:underline">
                Sign Up
              </Link>
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
