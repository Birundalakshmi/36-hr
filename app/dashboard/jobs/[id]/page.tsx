'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { MapPin, Calendar, DollarSign, ArrowLeft, User, Star } from 'lucide-react'

export default function JobDetailsPage() {
  const router = useRouter()
  const params = useParams()
  const [job, setJob] = useState<any>(null)

  const sampleJobs = [
    {
      id: '1',
      title: 'Burst Pipe in Kitchen',
      propertyName: '42 Oak Street',
      fullAddress: '42 Oak Street, London SW1A 1AA',
      description: 'Water leaking from pipe under kitchen sink. Urgent repair needed to prevent further damage. The leak started yesterday and is getting worse. Need immediate attention.',
      issueType: 'Plumbing',
      priority: 'high',
      budget: 350,
      deadline: '2024-12-25',
      status: 'open',
      clientName: 'John Smith',
      clientRating: 4.8,
      estimatedHours: 4,
      requirements: ['Licensed plumber', 'Own tools', 'Emergency availability']
    },
    {
      id: '2',
      title: 'Bathroom Tile Replacement',
      propertyName: '22 Birch Road',
      fullAddress: '22 Birch Road, Manchester M1 1AA',
      description: 'Several tiles cracked in main bathroom. Need replacement and regrouting. Materials can be provided if needed. Looking for quality workmanship.',
      issueType: 'General Repair',
      priority: 'medium',
      budget: 250,
      deadline: '2024-12-22',
      status: 'open',
      clientName: 'Sarah Johnson',
      clientRating: 4.5,
      estimatedHours: 6,
      requirements: ['Tiling experience', 'References required', 'Weekend availability']
    }
  ]

  useEffect(() => {
    const savedJobs = JSON.parse(localStorage.getItem('jobs') || '[]')
    const allJobs = savedJobs.length > 0 ? savedJobs : sampleJobs
    const foundJob = allJobs.find((j: any) => j.id === params.id)
    setJob(foundJob)
  }, [params.id])

  const handleApply = () => {
    alert(`Application submitted for: ${job.title}`)
    router.push('/dashboard/jobs')
  }

  if (!job) {
    return <div className="p-6">Job not found</div>
  }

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

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Jobs
      </button>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="flex justify-between items-start mb-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(job.priority)}`}>
                {getPriorityLabel(job.priority)}
              </span>
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                {job.issueType}
              </span>
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{job.title}</h1>
            
            <div className="flex items-center gap-2 text-gray-600 mb-2">
              <MapPin className="w-5 h-5" />
              <span className="text-lg">{job.propertyName}</span>
            </div>
            
            <p className="text-gray-600">{job.fullAddress}</p>
          </div>
          
          <div className="text-right">
            <div className="text-4xl font-bold text-green-600 mb-2">
              £{job.budget.toFixed(2)}
            </div>
            <div className="text-sm text-gray-500">Fixed Price</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-gray-400" />
            <div>
              <div className="text-sm text-gray-500">Deadline</div>
              <div className="font-medium">{new Date(job.deadline).toLocaleDateString('en-GB', { 
                day: 'numeric', 
                month: 'long', 
                year: 'numeric' 
              })}</div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <User className="w-5 h-5 text-gray-400" />
            <div>
              <div className="text-sm text-gray-500">Client</div>
              <div className="font-medium">{job.clientName}</div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Star className="w-5 h-5 text-yellow-400 fill-current" />
            <div>
              <div className="text-sm text-gray-500">Client Rating</div>
              <div className="font-medium">{job.clientRating}/5.0</div>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Job Description</h2>
          <p className="text-gray-700 leading-relaxed">{job.description}</p>
        </div>

        {job.requirements && job.requirements.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Requirements</h2>
            <ul className="space-y-2">
              {job.requirements.map((req: string, index: number) => (
                <li key={index} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700">{req}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex justify-between items-center pt-6 border-t border-gray-200">
          <div className="text-sm text-gray-500">
            Estimated Duration: {job.estimatedHours} hours
          </div>
          <button
            onClick={handleApply}
            className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium text-lg transition-colors"
          >
            Apply Now
          </button>
        </div>
      </div>
    </div>
  )
}