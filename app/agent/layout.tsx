'use client'

import { useState, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { useAuth } from '../hooks/useAuth'
import TopNavbar from '../components/TopNavbar'

interface AgentLayoutProps {
  children: React.ReactNode
}

export default function AgentLayout({ children }: AgentLayoutProps) {
  const pathname = usePathname()
  const router = useRouter()
  const { user, loading } = useAuth()
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  
  // Get current page from pathname
  const currentPage = pathname.split('/').pop() || 'dashboard'
  
  // Redirect if not authenticated or not an agent
  useEffect(() => {
    if (!loading && (!user || user.role !== 'agent')) {
      router.push('/')
    }
  }, [user, loading, router])
  
  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }
  
  if (!user || user.role !== 'agent') {
    return null
  }

  const mainMenu = [
    { name: 'Dashboard', href: '/agent/dashboard' },
    { name: 'Post New Job', href: '/agent/post-job' },
    { name: 'All Jobs', href: '/agent/all-jobs' },
    { name: 'Payments', href: '/agent/payments' },
  ]

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
    if (!isDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900">
      {/* Sidebar */}
      <div className={`${sidebarCollapsed ? 'w-16' : 'w-64'} bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 transition-all duration-300`}>
        {/* Logo */}
        <div className="flex items-center h-16 px-4 border-b border-slate-200 dark:border-slate-700">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">T</span>
          </div>
          {!sidebarCollapsed && (
            <span className="ml-3 text-lg font-semibold text-slate-900 dark:text-white">
              Taskify
            </span>
          )}
        </div>

        {/* Navigation */}
        <nav className="mt-6 px-3 flex-1">
          {/* Main Menu */}
          <div>
            {!sidebarCollapsed && (
              <h3 className="px-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
                Main Menu
              </h3>
            )}
            {mainMenu.map((item) => {
              const isActive = currentPage === item.name.toLowerCase().replace(' ', '-')
              
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className={`flex items-center px-3 py-2.5 mb-1 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {!sidebarCollapsed && <span>{item.name}</span>}
                </a>
              )
            })}
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <TopNavbar />

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}