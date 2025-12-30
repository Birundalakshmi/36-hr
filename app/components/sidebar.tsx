'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '../lib/utils'
import { 
  LayoutDashboard, 
  Plus, 
  Settings, 
  User, 
  Moon, 
  Sun,
  CheckSquare,
  Briefcase,
  Clock,
  CreditCard
} from 'lucide-react'
import { Button } from './ui/button'
import { useTaskStore } from '../store/taskStore'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Open Jobs', href: '/dashboard/jobs', icon: Briefcase },
  { name: 'Active Jobs', href: '/dashboard/active-jobs', icon: Clock },
  { name: 'Payments', href: '/dashboard/payments', icon: CreditCard },
]

export function Sidebar() {
  const pathname = usePathname()
  const { settings, toggleTheme } = useTaskStore()

  return (
    <div className="flex h-full w-64 flex-col bg-card border-r">
      <div className="flex h-16 items-center px-6 border-b">
        <CheckSquare className="h-8 w-8 text-primary" />
        <span className="ml-2 text-lg font-semibold">Taskify</span>
      </div>
      
      <nav className="flex-1 space-y-1 px-3 py-4">
        <div className="mb-4">
          <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Main Menu
          </h3>
          {navigation.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                )}
              >
                <Icon className="mr-3 h-5 w-5" />
                {item.name}
              </Link>
            )
          })}
        </div>
      </nav>
      
      <div className="p-4 border-t">
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleTheme}
          className="w-full justify-start mb-2"
        >
          {settings.theme === 'light' ? (
            <Moon className="mr-2 h-4 w-4" />
          ) : (
            <Sun className="mr-2 h-4 w-4" />
          )}
          {settings.theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
          onClick={() => {
            localStorage.removeItem('user')
            window.location.href = '/'
          }}
        >
          Logout
        </Button>
      </div>
    </div>
  )
}