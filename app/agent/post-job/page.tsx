'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, X, Upload, Home, Wrench, DollarSign, Camera } from 'lucide-react'

export default function PostJobPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    propertyName: '',
    fullAddress: '',
    issueType: '',
    issueTitle: '',
    detailedDescription: '',
    estimatedBudget: '',
    priorityLevel: 'medium'
  })
  const [uploadedImages, setUploadedImages] = useState<File[]>([])

  const issueTypes = [
    'Plumbing',
    'Electrical',
    'Heating/Cooling',
    'Roofing',
    'Flooring',
    'Painting',
    'Carpentry',
    'Appliance Repair',
    'General Maintenance',
    'Other'
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const job = {
      id: Date.now().toString(),
      title: formData.issueTitle,
      description: formData.detailedDescription,
      location: formData.fullAddress,
      budget: parseFloat(formData.estimatedBudget),
      deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 30 days from now
      requirements: [formData.issueType],
      status: 'open',
      agentId: 'current-agent-id',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      propertyName: formData.propertyName,
      issueType: formData.issueType,
      priority: formData.priorityLevel
    }
    
    const existingJobs = JSON.parse(localStorage.getItem('jobs') || '[]')
    localStorage.setItem('jobs', JSON.stringify([...existingJobs, job]))
    router.push('/agent/all-jobs')
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setUploadedImages([...uploadedImages, ...Array.from(e.target.files)])
    }
  }

  const removeImage = (index: number) => {
    setUploadedImages(uploadedImages.filter((_, i) => i !== index))
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low': return 'bg-green-100 text-green-800 border-green-300'
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      case 'high': return 'bg-red-100 text-red-800 border-red-300'
      default: return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'low': return '🟢'
      case 'medium': return '🟡'
      case 'high': return '🔴'
      default: return '⚪'
    }
  }

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Form Section */}
      <div className="lg:col-span-2">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Post New Job</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Property Information */}
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Home className="w-5 h-5 text-indigo-600" />
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Property Information</h2>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Property Name
                </label>
                <input
                  type="text"
                  value={formData.propertyName}
                  onChange={(e) => setFormData({ ...formData, propertyName: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700"
                  placeholder="e.g., 42 Oak Street"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Full Address
                </label>
                <input
                  type="text"
                  value={formData.fullAddress}
                  onChange={(e) => setFormData({ ...formData, fullAddress: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700"
                  placeholder="Full property address"
                  required
                />
              </div>
            </div>
          </div>

          {/* Issue Details */}
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Wrench className="w-5 h-5 text-indigo-600" />
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Issue Details</h2>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Issue Type
                </label>
                <select
                  value={formData.issueType}
                  onChange={(e) => setFormData({ ...formData, issueType: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700"
                  required
                >
                  <option value="">Select issue type</option>
                  {issueTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Issue Title
                </label>
                <input
                  type="text"
                  value={formData.issueTitle}
                  onChange={(e) => setFormData({ ...formData, issueTitle: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700"
                  placeholder="Brief description of the issue"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Detailed Description
                </label>
                <textarea
                  value={formData.detailedDescription}
                  onChange={(e) => setFormData({ ...formData, detailedDescription: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700"
                  rows={4}
                  placeholder="Provide details about the issue, location within property, urgency..."
                  required
                />
              </div>
            </div>
          </div>

          {/* Budget & Priority */}
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 p-6">
            <div className="flex items-center gap-2 mb-4">
              <DollarSign className="w-5 h-5 text-indigo-600" />
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Budget & Priority</h2>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Estimated Budget (£)
                </label>
                <input
                  type="number"
                  value={formData.estimatedBudget}
                  onChange={(e) => setFormData({ ...formData, estimatedBudget: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700"
                  placeholder="Enter budget"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Priority Level
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {['low', 'medium', 'high'].map((priority) => (
                    <button
                      key={priority}
                      type="button"
                      onClick={() => setFormData({ ...formData, priorityLevel: priority })}
                      className={`p-3 border-2 rounded-lg text-center transition-colors ${
                        formData.priorityLevel === priority
                          ? getPriorityColor(priority)
                          : 'border-slate-200 dark:border-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <div className="text-2xl mb-1">{getPriorityIcon(priority)}</div>
                      <div className="text-sm font-medium capitalize">{priority}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Upload Images */}
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Camera className="w-5 h-5 text-indigo-600" />
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Upload Images (Optional)</h2>
            </div>
            
            <div className="space-y-4">
              <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-6 text-center">
                <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Click to upload or drag and drop</p>
                <p className="text-xs text-slate-500">PNG, JPG up to 10MB</p>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="image-upload"
                />
                <label
                  htmlFor="image-upload"
                  className="mt-3 inline-block px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 cursor-pointer"
                >
                  Choose Files
                </label>
              </div>
              
              {uploadedImages.length > 0 && (
                <div className="grid grid-cols-3 gap-3">
                  {uploadedImages.map((file, index) => (
                    <div key={index} className="relative">
                      <img
                        src={URL.createObjectURL(file)}
                        alt={`Upload ${index + 1}`}
                        className="w-full h-20 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-6 py-2 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium"
            >
              Post Job
            </button>
          </div>
        </form>
      </div>

      {/* Job Preview */}
      <div className="lg:col-span-1">
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 p-6 sticky top-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Job Preview</h3>
          
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-slate-900 dark:text-white">
                  {formData.issueTitle || 'Job Title'}
                </h4>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(formData.priorityLevel)}`}>
                  {formData.priorityLevel.charAt(0).toUpperCase() + formData.priorityLevel.slice(1)}
                </span>
              </div>
              
              <div className="flex items-center gap-1 text-sm text-slate-600 dark:text-slate-400 mb-2">
                <span>📍</span>
                <span>{formData.propertyName || 'Property Name'}</span>
              </div>
              
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                {formData.detailedDescription || 'Job description will appear here...'}
              </p>
              
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-400">
                  {formData.issueType || 'Issue Type'}
                </span>
                <span className="font-medium text-slate-900 dark:text-white">
                  £{formData.estimatedBudget || '0'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}