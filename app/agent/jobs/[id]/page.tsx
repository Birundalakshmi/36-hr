'use client'

import { useState } from 'react'
import { ArrowLeft, Star, Edit, Share, X, Send, CheckCircle, Clock, AlertCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function JobDetails({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('overview')
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<Array<{id: number, text: string, sender: 'agent' | 'contractor', time: string}>>([])  

  const sendMessage = () => {
    if (message.trim()) {
      const newMessage = {
        id: Date.now(),
        text: message,
        sender: 'agent' as const,
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
      }
      setMessages([...messages, newMessage])
      setMessage('')
    }
  }

  const jobsData = {
    1: {
      id: 1,
      name: 'Kitchen Sink Pipe Leak Repair',
      address: '123 Oak Street, Springfield, IL',
      jobType: 'Plumbing Emergency',
      date: 'Dec 15, 2024',
      urgency: 'urgent',
      payment: '₹18,000',
      description: 'Emergency plumbing repair needed for a burst pipe in the kitchen area. Water damage prevention required immediately.',
      propertyName: 'Sunrise Apartments',
      status: 'in-progress'
    },
    2: {
      id: 2,
      name: 'Boiler Replacement Service',
      address: '456 Maple Avenue, Denver, CO',
      jobType: 'HVAC Service',
      date: 'Dec 16, 2024',
      urgency: 'medium',
      payment: '₹85,000',
      description: 'Complete boiler replacement service including removal of old unit and installation of new energy-efficient boiler system.',
      propertyName: 'Maple Heights Complex',
      status: 'invoiced'
    },
    3: {
      id: 3,
      name: 'AC Unit Maintenance Check',
      address: '789 Pine Road, Austin, TX',
      jobType: 'HVAC Maintenance',
      date: 'Dec 17, 2024',
      urgency: 'low',
      payment: '₹12,000',
      description: 'Routine maintenance check for AC unit including filter replacement, coil cleaning, and system diagnostics.',
      propertyName: 'Pine Valley Residences',
      status: 'completed'
    }
  }
  
  const jobData = jobsData[parseInt(params.id) as keyof typeof jobsData] || jobsData[1]

  const agents = [
    { rank: 1, name: 'Rajesh Kumar', profession: 'Senior Plumber', rating: 4.9, match: 95 },
    { rank: 2, name: 'Amit Singh', profession: 'Plumbing Specialist', rating: 4.8, match: 92 },
    { rank: 3, name: 'Priya Sharma', profession: 'Emergency Plumber', rating: 4.7, match: 88 }
  ]

  const statusSteps = [
    { name: 'Open', icon: AlertCircle, color: 'text-blue-500', bgColor: 'bg-blue-500' },
    { name: 'Applications', icon: Clock, color: 'text-yellow-500', bgColor: 'bg-yellow-500' },
    { name: 'In Progress', icon: Clock, color: 'text-orange-500', bgColor: 'bg-orange-500' },
    { name: 'Completed', icon: CheckCircle, color: 'text-green-500', bgColor: 'bg-green-500' },
    { name: 'Paid', icon: CheckCircle, color: 'text-purple-500', bgColor: 'bg-purple-500' }
  ]
  
  const getStatusIndex = (status: string) => {
    const statusMap: { [key: string]: number } = {
      'open': 0,
      'applications': 1,
      'in-progress': 2,
      'completed': 3,
      'paid': 4
    }
    return statusMap[status] || 0
  }
  
  const currentStep = getStatusIndex(jobData.status)
  const progressPercentage = jobData.status === 'completed' ? 100 : jobData.status === 'invoiced' ? 90 : jobData.status === 'in-progress' ? 65 : 20

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
      case 'urgent': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Job Details</h1>
          <button 
            onClick={() => router.back()}
            className="flex items-center space-x-2 px-4 py-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
        </div>
      </div>

      <div className="flex gap-6 p-6">
        {/* Main Content */}
        <div className="flex-1 space-y-6">
          {/* Job Card */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">{jobData.name}</h2>
                <div className="space-y-2 text-slate-600 dark:text-slate-400">
                  <p>📍 {jobData.address}</p>
                  <p>🔧 {jobData.jobType}</p>
                  <p>📅 {jobData.date}</p>
                </div>
              </div>
              <div className="text-right">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getUrgencyColor(jobData.urgency)} mb-3 inline-block`}>
                  {jobData.urgency.charAt(0).toUpperCase() + jobData.urgency.slice(1)}
                </span>
                <div className="text-3xl font-bold text-slate-900 dark:text-white">{jobData.payment}</div>
                <div className="text-sm text-slate-500 dark:text-slate-400">Payment</div>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
            <div className="border-b border-slate-200 dark:border-slate-700">
              <div className="flex space-x-8 px-6">
                {['overview', 'applications', 'chat', 'invoice'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`py-4 text-sm font-medium border-b-2 transition-colors ${
                      activeTab === tab
                        ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                        : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {/* Description */}
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Description</h3>
                    <p className="text-slate-600 dark:text-slate-400">{jobData.description}</p>
                  </div>

                  {/* Property Details */}
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Property Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4">
                        <h4 className="font-medium text-slate-900 dark:text-white">Property Name</h4>
                        <p className="text-slate-600 dark:text-slate-400">{jobData.propertyName}</p>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4">
                        <h4 className="font-medium text-slate-900 dark:text-white">Address</h4>
                        <p className="text-slate-600 dark:text-slate-400">{jobData.address}</p>
                      </div>
                    </div>
                  </div>

                  {/* Smart Suggestions */}
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Smart Suggestions</h3>
                    <div className="space-y-3">
                      {agents.map((agent) => (
                        <div key={agent.rank} className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4 hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors cursor-pointer">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                                #{agent.rank}
                              </div>
                              <div>
                                <h4 className="font-medium text-slate-900 dark:text-white">{agent.name}</h4>
                                <p className="text-sm text-slate-600 dark:text-slate-400">{agent.profession}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-3">
                              <div className="flex items-center space-x-1">
                                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                <span className="text-sm font-medium text-slate-900 dark:text-white">{agent.rating}</span>
                              </div>
                              <span className="px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 rounded-full text-xs font-medium">
                                {agent.match}% Match
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              
              {activeTab === 'applications' && (
                <div className="text-center py-12">
                  <div className="text-slate-500 dark:text-slate-400 mb-2">
                    <h3 className="text-lg font-semibold mb-2">No Applications Yet</h3>
                    <p>Contractors will be able to apply for this job once it's published.</p>
                  </div>
                </div>
              )}
              
              {activeTab === 'chat' && (
                <div className="space-y-4">
                  {/* Chat Messages Area */}
                  <div className="h-96 bg-slate-50 dark:bg-slate-700 rounded-lg p-4 overflow-y-auto">
                    {messages.length === 0 ? (
                      <div className="text-center py-12 text-slate-500 dark:text-slate-400">
                        <h3 className="text-lg font-semibold mb-2">No Messages Yet</h3>
                        <p>Start a conversation with the contractor.</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {messages.map((msg) => (
                          <div key={msg.id} className={`flex ${msg.sender === 'agent' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-xs px-4 py-2 rounded-lg ${
                              msg.sender === 'agent' 
                                ? 'bg-blue-500 text-white' 
                                : 'bg-white dark:bg-slate-600 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-500'
                            }`}>
                              <p className="text-sm">{msg.text}</p>
                              <p className={`text-xs mt-1 ${
                                msg.sender === 'agent' ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'
                              }`}>
                                {msg.time}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  {/* Chat Input */}
                  <div className="flex space-x-3">
                    <input
                      type="text"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                      placeholder="Type your message..."
                      className="flex-1 px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button 
                      onClick={sendMessage}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center space-x-2"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send</span>
                    </button>
                  </div>
                </div>
              )}
              
              {activeTab === 'invoice' && (
                <div className="text-center py-12">
                  {jobData.status === 'invoiced' ? (
                    <div className="text-slate-900 dark:text-white">
                      <h3 className="text-lg font-semibold mb-2">Invoice Submitted</h3>
                      <p className="text-slate-600 dark:text-slate-400">Invoice #{jobData.id}001 - Amount: {jobData.payment}</p>
                    </div>
                  ) : (
                    <div className="text-slate-500 dark:text-slate-400">
                      <h3 className="text-lg font-semibold mb-2">No Invoice Yet</h3>
                      <p>The contractor will submit an invoice once the work is completed.</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-80 space-y-6">
          {/* Job Status Timeline */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Job Progress</h3>
            <div className="space-y-6">
              {statusSteps.map((step, index) => {
                const isCompleted = index < currentStep
                const isActive = index <= currentStep
                const isCurrent = index === currentStep
                const IconComponent = step.icon
                
                return (
                  <div key={step.name} className="relative">
                    {/* Connecting Line */}
                    {index < statusSteps.length - 1 && (
                      <div className={`absolute left-6 top-12 w-0.5 h-6 ${
                        isCompleted ? 'bg-green-500' : 'bg-slate-200 dark:bg-slate-600'
                      }`} />
                    )}
                    
                    <div className="flex items-center space-x-4">
                      {/* Icon Circle */}
                      <div className={`relative w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isCompleted 
                          ? 'bg-green-500 shadow-lg' 
                          : isCurrent
                          ? `${step.bgColor} shadow-lg`
                          : 'bg-slate-200 dark:bg-slate-600'
                      } ${isCurrent ? 'ring-4 ring-blue-200 dark:ring-blue-800 scale-110' : ''}`}>
                        <IconComponent className={`w-5 h-5 ${
                          isActive ? 'text-white' : 'text-slate-400 dark:text-slate-500'
                        }`} />
                        
                        {/* Pulse animation for current step */}
                        {isCurrent && (
                          <div className="absolute inset-0 rounded-full bg-blue-400 animate-ping opacity-20" />
                        )}
                      </div>
                      
                      {/* Step Info */}
                      <div className="flex-1">
                        <h4 className={`font-medium transition-colors ${
                          isActive 
                            ? 'text-slate-900 dark:text-white' 
                            : 'text-slate-500 dark:text-slate-400'
                        }`}>
                          {step.name}
                        </h4>
                        
                        {/* Status indicator */}
                        <div className="flex items-center space-x-2 mt-1">
                          {isCompleted && (
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                              Completed
                            </span>
                          )}
                          
                          {isCurrent && (
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
                              In Progress
                            </span>
                          )}
                          
                          {!isActive && (
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400">
                              Pending
                            </span>
                          )}
                        </div>
                      </div>
                      
                      {/* Progress Percentage */}
                      <div className="text-right">
                        <div className={`text-sm font-medium ${
                          isCompleted ? 'text-green-500' : isCurrent ? step.color : 'text-slate-400 dark:text-slate-500'
                        }`}>
                          {isCompleted ? '100%' : isCurrent ? (jobData.status === 'invoiced' ? '90%' : '60%') : '0%'}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
            
            {/* Overall Progress Bar */}
            <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
              <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400 mb-2">
                <span>Overall Progress</span>
                <span>{progressPercentage}%</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full transition-all duration-500" 
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                <Edit className="w-4 h-4" />
                <span>Edit Job</span>
              </button>
              <button className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg transition-colors">
                <Share className="w-4 h-4" />
                <span>Share Job</span>
              </button>
              <button className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 hover:bg-red-200 dark:hover:bg-red-800 rounded-lg transition-colors">
                <X className="w-4 h-4" />
                <span>Cancel Job</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}