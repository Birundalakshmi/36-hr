'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Moon, Sun, CheckCircle, Users, Briefcase } from 'lucide-react'
import { Button } from './components/ui/button'
import { Input } from './components/ui/input'
import { Card, CardContent, CardHeader } from './components/ui/card'
import { useAuth } from './hooks/useAuth'

type UserRole = 'contractor' | 'agent'
type AuthMode = 'login' | 'signup'

export default function AuthPage() {
  const router = useRouter()
  const { login, user } = useAuth()
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [selectedRole, setSelectedRole] = useState<UserRole>('contractor')
  const [authMode, setAuthMode] = useState<AuthMode>('login')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  })

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDarkMode])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Create user object
    const userData = {
      id: Date.now().toString(),
      name: formData.fullName || formData.email.split('@')[0],
      email: formData.email,
      role: selectedRole
    }
    
    // Login user
    login(userData)
    
    // Redirect based on role
    if (selectedRole === 'agent') {
      router.push('/agent/dashboard')
    } else {
      router.push('/dashboard')
    }
  }
  
  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      if (user.role === 'agent') {
        router.push('/agent/dashboard')
      } else {
        router.push('/dashboard')
      }
    }
  }, [user, router])

  const roleConfig = {
    contractor: {
      title: 'Contractor Portal',
      description: 'Access your projects, submit work, and manage invoices',
      icon: <Briefcase className="w-5 h-5" />,
      loginButton: 'Login as Contractor',
      features: ['Project Management', 'Time Tracking', 'Invoice Generation']
    },
    agent: {
      title: 'Agent Dashboard',
      description: 'Manage contractors, review work, and oversee projects',
      icon: <Users className="w-5 h-5" />,
      loginButton: 'Login as Agent',
      features: ['Team Management', 'Project Oversight', 'Performance Analytics']
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-950 transition-colors duration-300">
      {/* Theme Toggle */}
      <div className="absolute top-6 right-6 z-10">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 transition-all duration-200"
        >
          {isDarkMode ? (
            <Sun className="h-5 w-5 text-amber-500" />
          ) : (
            <Moon className="h-5 w-5 text-slate-600" />
          )}
        </Button>
      </div>

      <div className="flex min-h-screen items-center justify-center p-8">
        {/* Authentication Card */}
        <div className="w-full max-w-lg">
          {/* Authentication Card */}
          <Card className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-sm">
            <CardHeader className="pb-6 pt-8">
              {/* Brand Identity - Top Left */}
              <div className="flex items-center mb-8">
                <div className="w-6 h-6 bg-indigo-600 dark:bg-indigo-500 rounded mr-2 flex items-center justify-center">
                  <CheckCircle className="w-3 h-3 text-white" />
                </div>
                <h1 className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  Taskify
                </h1>
              </div>
              
              {/* Login Header */}
              <div className="text-center">
                <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">
                  Login
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Sign in to your account
                </p>
              </div>
            </CardHeader>

            <CardContent className="pb-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Role Selection */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Role
                  </label>
                  <div className="flex bg-slate-100 dark:bg-slate-700 rounded p-1">
                    {(['contractor', 'agent'] as UserRole[]).map((role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() => setSelectedRole(role)}
                        className={`flex-1 py-2 px-3 text-sm font-medium rounded transition-colors ${
                          selectedRole === role
                            ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-white shadow-sm'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        {role.charAt(0).toUpperCase() + role.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Signup Fields */}
                {authMode === 'signup' && (
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Full Name
                    </label>
                    <Input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Enter your full name"
                      className="bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600"
                      required
                    />
                  </div>
                )}

                {/* Email Field */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter your email"
                    className="bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600"
                    required
                  />
                </div>

                {/* Password Field */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      placeholder="Enter your password"
                      className="bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 pr-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Confirm Password Field (Signup only) */}
                {authMode === 'signup' && (
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <Input
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={formData.confirmPassword}
                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                        placeholder="Confirm your password"
                        className="bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 pr-10"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                      >
                        {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                )}

                {/* Forgot Password Link (Login only) */}
                {authMode === 'login' && (
                  <div className="text-right">
                    <button
                      type="button"
                      className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 font-medium"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 transition-colors"
                >
                  {authMode === 'login' ? 'Login' : 'Create Account'}
                </Button>
                
                {/* Role Indicator */}
                {authMode === 'login' && (
                  <div className="text-center">
                    <p className="text-xs text-slate-400 dark:text-slate-500">
                      Logging in as {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}
                    </p>
                  </div>
                )}

                {/* Mode Switch */}
                <div className="text-center pt-4 border-t border-slate-200 dark:border-slate-700">
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {authMode === 'login' ? "Don't have an account? " : "Already have an account? "}
                    <button
                      type="button"
                      onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
                      className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 font-medium"
                    >
                      {authMode === 'login' ? 'Sign up' : 'Sign in'}
                    </button>
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}