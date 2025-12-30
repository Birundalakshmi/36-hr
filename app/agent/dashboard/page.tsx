'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Briefcase, Activity, AlertTriangle, CheckCircle2 } from 'lucide-react'

export default function AgentDashboard() {
  const router = useRouter()
  const [statusFilter, setStatusFilter] = useState('All Status')

  const recentJobs = [
    {
      id: 1,
      name: 'Kitchen Sink Pipe Leak Repair',
      urgency: 'urgent',
      address: '123 Oak Street, Springfield, IL',
      payment: '$180',
      progress: 'in-progress'
    },
    {
      id: 2,
      name: 'Boiler Replacement Service',
      urgency: 'medium',
      address: '456 Maple Avenue, Denver, CO',
      payment: '$850',
      progress: 'invoiced'
    },
    {
      id: 3,
      name: 'AC Unit Maintenance Check',
      urgency: 'low',
      address: '789 Pine Road, Austin, TX',
      payment: '$120',
      progress: 'completed'
    },
    {
      id: 4,
      name: 'Bathroom Toilet Clog Emergency',
      urgency: 'urgent',
      address: '321 Elm Street, Seattle, WA',
      payment: '$95',
      progress: 'in-progress'
    },
    {
      id: 5,
      name: 'Electrical Outlet Installation',
      urgency: 'medium',
      address: '654 Cedar Drive, Phoenix, AZ',
      payment: '$220',
      progress: 'completed'
    },
    {
      id: 6,
      name: 'Water Heater Thermostat Repair',
      urgency: 'low',
      address: '987 Birch Lane, Miami, FL',
      payment: '$160',
      progress: 'invoiced'
    }
  ]

  const stats = [
    { 
      title: 'Total Jobs', 
      value: recentJobs.length.toString(), 
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      textColor: 'text-blue-600 dark:text-blue-400',
      icon: Briefcase
    },
    { 
      title: 'Active Jobs', 
      value: recentJobs.filter(job => job.progress === 'in-progress').length.toString(), 
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      textColor: 'text-green-600 dark:text-green-400',
      icon: Activity
    },
    { 
      title: 'Urgent Jobs', 
      value: recentJobs.filter(job => job.urgency === 'urgent').length.toString(), 
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      textColor: 'text-red-600 dark:text-red-400',
      icon: AlertTriangle
    },
    { 
      title: 'Jobs Completed', 
      value: recentJobs.filter(job => job.progress === 'completed').length.toString(), 
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      textColor: 'text-purple-600 dark:text-purple-400',
      icon: CheckCircle2
    }
  ]

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
      case 'urgent': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'
    }
  }

  const getProgressColor = (progress: string) => {
    switch (progress) {
      case 'in-progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
      case 'invoiced': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300'
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'
    }
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon
          return (
            <div key={index} className={`${stat.bgColor} rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 hover:shadow-xl hover:scale-105 hover:-translate-y-1 transition-all duration-300 cursor-pointer group relative overflow-hidden`}>
              {/* Subtle gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="flex items-center justify-between relative z-10">
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                    {stat.title}
                  </p>
                  <p className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                    {stat.value}
                  </p>
                </div>
                <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                  <IconComponent className="w-7 h-7 text-white drop-shadow-sm" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Recent Jobs Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Recent Jobs</h2>
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => router.push('/agent/all-jobs')}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors"
            >
              View All Jobs
            </button>
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-sm"
            >
              <option>All Status</option>
              <option>In Progress</option>
              <option>Invoiced</option>
              <option>Completed</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {recentJobs
            .slice(0, 4)
            .filter(job => statusFilter === 'All Status' || job.progress.toLowerCase().replace('-', ' ') === statusFilter.toLowerCase())
            .map((job) => (
            <div key={job.id} className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 hover:shadow-lg hover:scale-[1.02] transition-all duration-200 cursor-pointer group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {job.name}
                  </h3>
                  <div className="flex items-center space-x-2 mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getUrgencyColor(job.urgency)}`}>
                      {job.urgency.charAt(0).toUpperCase() + job.urgency.slice(1)}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getProgressColor(job.progress)}`}>
                      {job.progress.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">
                    {job.payment}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Payment</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400">
                  <div className="w-4 h-4 bg-slate-200 dark:bg-slate-600 rounded flex items-center justify-center">
                    <span className="text-xs">📍</span>
                  </div>
                  <span className="truncate max-w-[200px]">{job.address}</span>
                </div>
                
                <button 
                  onClick={() => router.push(`/agent/jobs/${job.id}`)}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors opacity-0 group-hover:opacity-100 transform translate-y-1 group-hover:translate-y-0 transition-all duration-200"
                >
                  View Details
                </button>
              </div>
              
              {/* Progress Bar */}
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2">
                  <span>Progress</span>
                  <span>{job.progress === 'completed' ? '100%' : job.progress === 'invoiced' ? '90%' : '65%'}</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-500 ${
                      job.progress === 'completed' ? 'bg-green-500 w-full' :
                      job.progress === 'invoiced' ? 'bg-orange-500 w-[90%]' :
                      'bg-blue-500 w-[65%]'
                    }`}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}