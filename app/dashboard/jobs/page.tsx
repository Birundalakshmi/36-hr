'use client'

import { useState, useEffect } from 'react'
import { Search, MapPin, Calendar } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function JobsPage() {
  const router = useRouter()
  const [jobs, setJobs] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [urgencyFilter, setUrgencyFilter] = useState('All Urgency')
  const [typeFilter, setTypeFilter] = useState('All Types')

  const sampleJobs = [
    {
      id: '1',
      title: 'Burst Pipe in Kitchen',
      propertyName: '42 Oak Street',
      description: 'Water leaking from pipe under kitchen sink. Urgent repair needed.',
      issueType: 'Plumbing',
      priority: 'high',
      budget: 350,
      deadline: '2024-12-25',
      status: 'open'
    },
    {
      id: '2',
      title: 'Bathroom Tile Replacement',
      propertyName: '22 Birch Road',
      description: 'Several tiles cracked in main bathroom. Need replacement and regrouting.',
      issueType: 'General Repair',
      priority: 'medium',
      budget: 250,
      deadline: '2024-12-22',
      status: 'open'
    }
  ]

  useEffect(() => {
    const savedJobs = JSON.parse(localStorage.getItem('jobs') || '[]')
    setJobs(savedJobs.length > 0 ? savedJobs : sampleJobs)
  }, [])

  const filteredJobs = jobs.filter((job: any) => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.propertyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.issueType.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesUrgency = urgencyFilter === 'All Urgency' || 
                          (urgencyFilter === 'Urgent' && job.priority === 'high') ||
                          (urgencyFilter === 'Medium' && job.priority === 'medium') ||
                          (urgencyFilter === 'Low' && job.priority === 'low')
    
    const matchesType = typeFilter === 'All Types' || job.issueType === typeFilter
    
    return matchesSearch && matchesUrgency && matchesType && job.status === 'open'
  })

  const urgentJobs = jobs.filter((job: any) => job.priority === 'high' && job.status === 'open').length
  const totalBudget = filteredJobs.reduce((sum: number, job: any) => sum + job.budget, 0)

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case 'high': return 'Urgent'
      case 'medium': return 'Medium'
      case 'low': return 'Low'
      default: return 'Normal'
    }
  }

  const issueTypes = [...new Set(jobs.map((job: any) => job.issueType))]

  return (
    <div className="p-6 space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Open Jobs</h1>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="text-3xl font-bold text-gray-900">{filteredJobs.length}</div>
          <div className="text-sm text-gray-600">Jobs Available</div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="text-3xl font-bold text-red-600">{urgentJobs}</div>
          <div className="text-sm text-gray-600">Urgent Jobs</div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="text-3xl font-bold text-green-600">£{totalBudget.toFixed(2)}</div>
          <div className="text-sm text-gray-600">Total Budget</div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="🔍 Search jobs by title, property, or type..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          <select
            value={urgencyFilter}
            onChange={(e) => setUrgencyFilter(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>All Urgency</option>
            <option>Urgent</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
          
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>All Types</option>
            {issueTypes.map((type: string) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
        
        <div className="mt-4 text-sm text-gray-600">
          Showing {filteredJobs.length} of {jobs.filter((job: any) => job.status === 'open').length} available jobs
        </div>
      </div>

      {/* Jobs List */}
      <div className="space-y-4">
        {filteredJobs.map((job: any) => (
          <div key={job.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(job.priority)}`}>
                    {getPriorityLabel(job.priority)}
                  </span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                    {job.issueType}
                  </span>
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{job.title}</h3>
                
                <div className="flex items-center gap-2 text-gray-600 mb-3">
                  <MapPin className="w-4 h-4" />
                  <span>{job.propertyName}</span>
                </div>
                
                <p className="text-gray-700 mb-4">{job.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-green-600">
                    £{job.budget.toFixed(2)}
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(job.deadline).toLocaleDateString('en-GB', { 
                      day: 'numeric', 
                      month: 'short', 
                      year: 'numeric' 
                    })}</span>
                  </div>
                </div>
              </div>
              
              <div className="ml-6">
                <button 
                  onClick={() => router.push(`/dashboard/jobs/${job.id}`)}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredJobs.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <p className="text-gray-500">No jobs found matching your criteria.</p>
        </div>
      )}
    </div>
  )
}