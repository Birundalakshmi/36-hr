'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Sidebar } from '../components/sidebar'
import { useAuth } from '../hooks/useAuth'
import TopNavbar from '../components/TopNavbar'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const { user, loading } = useAuth()
  
  // Redirect if not authenticated or not a contractor
  useEffect(() => {
    if (!loading && (!user || user.role !== 'contractor')) {
      router.push('/')
    }
  }, [user, loading, router])
  
  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }
  
  if (!user || user.role !== 'contractor') {
    return null
  }
  
  return (
    <div className="flex h-screen bg-gray-50 dark:bg-slate-900">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNavbar />
        <main className="flex-1 overflow-auto bg-gray-50 dark:bg-slate-900">
          {children}
        </main>
      </div>
    </div>
  )
}