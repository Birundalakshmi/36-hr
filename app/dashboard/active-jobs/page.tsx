'use client'

import { useState } from 'react'
import { Upload, Plus, Trash2, MapPin, Home, DollarSign } from 'lucide-react'

export default function ActiveJobsPage() {
  const [selectedJob, setSelectedJob] = useState('1')
  const [jobStatus, setJobStatus] = useState('In Progress')
  const [uploadedPhotos, setUploadedPhotos] = useState<File[]>([])
  const [workNotes, setWorkNotes] = useState('')
  const [hoursWorked, setHoursWorked] = useState(0)
  const [hourlyRate, setHourlyRate] = useState(45)
  const [materials, setMaterials] = useState([{ name: '', cost: 0 }])

  const activeJobs = [
    {
      id: '1',
      title: 'Broken Boiler',
      property: '8 Pine Close',
      address: '8 Pine Close, London N1 8TT',
      budget: 500,
      description: 'Boiler not producing hot water. Tenant reporting no heating for 2 days.',
      status: 'In Progress'
    }
  ]

  const currentJob = activeJobs.find(job => job.id === selectedJob)

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setUploadedPhotos([...uploadedPhotos, ...Array.from(e.target.files)])
    }
  }

  const removePhoto = (index: number) => {
    setUploadedPhotos(uploadedPhotos.filter((_, i) => i !== index))
  }

  const addMaterial = () => {
    setMaterials([...materials, { name: '', cost: 0 }])
  }

  const updateMaterial = (index: number, field: string, value: any) => {
    const updated = materials.map((material, i) => 
      i === index ? { ...material, [field]: value } : material
    )
    setMaterials(updated)
  }

  const removeMaterial = (index: number) => {
    setMaterials(materials.filter((_, i) => i !== index))
  }

  const labourCost = hoursWorked * hourlyRate
  const materialsCost = materials.reduce((sum, material) => sum + (material.cost || 0), 0)
  const subtotal = labourCost + materialsCost
  const vat = subtotal * 0.2
  const total = subtotal + vat

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Active Jobs</h1>
        <p className="text-gray-600">Your Active Jobs</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Job List Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="text-lg font-semibold mb-4 text-center">1</div>
            
            {activeJobs.map((job) => (
              <div
                key={job.id}
                onClick={() => setSelectedJob(job.id)}
                className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                  selectedJob === job.id 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <h3 className="font-semibold text-gray-900">{job.title}</h3>
                <div className="text-sm text-blue-600 mt-1">{job.status}</div>
                <div className="text-sm text-gray-600 mt-1">{job.property}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Job Details */}
        <div className="lg:col-span-2 space-y-6">
          {currentJob && (
            <>
              {/* Job Header */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">{currentJob.title}</h2>
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mt-2">
                      {currentJob.status}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  <div>
                    <div className="flex items-center gap-2 text-gray-600 mb-2">
                      <Home className="w-4 h-4" />
                      <span className="font-medium">Property</span>
                    </div>
                    <div className="text-gray-900">{currentJob.property}</div>
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-2 text-gray-600 mb-2">
                      <MapPin className="w-4 h-4" />
                      <span className="font-medium">Address</span>
                    </div>
                    <div className="text-gray-900">{currentJob.address}</div>
                  </div>
                  
                  <div className="md:col-span-2">
                    <div className="flex items-center gap-2 text-gray-600 mb-2">
                      <DollarSign className="w-4 h-4" />
                      <span className="font-medium">Budget</span>
                    </div>
                    <div className="text-xl font-bold text-green-600">£{currentJob.budget.toFixed(2)}</div>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-gray-700">{currentJob.description}</p>
                </div>
              </div>

              {/* Status Update */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Update Status</h3>
                <select
                  value={jobStatus}
                  onChange={(e) => setJobStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>In Progress</option>
                  <option>Completed</option>
                  <option>On Hold</option>
                  <option>Cancelled</option>
                </select>
              </div>

              {/* Upload Photos */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Upload Photos</h3>
                
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 mb-2">Click to upload work photos</p>
                  <p className="text-xs text-gray-500">PNG, JPG up to 10MB</p>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                    id="photo-upload"
                  />
                  <label
                    htmlFor="photo-upload"
                    className="mt-3 inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
                  >
                    Choose Files
                  </label>
                </div>

                {uploadedPhotos.length > 0 && (
                  <div className="grid grid-cols-3 gap-3 mt-4">
                    {uploadedPhotos.map((file, index) => (
                      <div key={index} className="relative">
                        <img
                          src={URL.createObjectURL(file)}
                          alt={`Work photo ${index + 1}`}
                          className="w-full h-20 object-cover rounded-lg"
                        />
                        <button
                          onClick={() => removePhoto(index)}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Work Notes */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Work Notes</h3>
                <textarea
                  value={workNotes}
                  onChange={(e) => setWorkNotes(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={4}
                  placeholder="Add notes about the work done..."
                />
              </div>

              {/* Work Summary */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Work Summary</h3>
                  <span className="px-2 py-1 bg-red-100 text-red-800 text-xs font-medium rounded">
                    VERY IMPORTANT
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Hours Worked
                    </label>
                    <input
                      type="number"
                      value={hoursWorked}
                      onChange={(e) => setHoursWorked(Number(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      min="0"
                      step="0.5"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Rate per Hour (£)
                    </label>
                    <input
                      type="number"
                      value={hourlyRate}
                      onChange={(e) => setHourlyRate(Number(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      min="0"
                    />
                  </div>
                </div>

                {/* Materials */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Materials Used
                  </label>
                  
                  {materials.map((material, index) => (
                    <div key={index} className="flex gap-2 mb-2">
                      <input
                        type="text"
                        placeholder="Material name"
                        value={material.name}
                        onChange={(e) => updateMaterial(index, 'name', e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <input
                        type="number"
                        placeholder="Cost (£)"
                        value={material.cost || ''}
                        onChange={(e) => updateMaterial(index, 'cost', Number(e.target.value))}
                        className="w-32 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        min="0"
                        step="0.01"
                      />
                      {materials.length > 1 && (
                        <button
                          onClick={() => removeMaterial(index)}
                          className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                  
                  <button
                    onClick={addMaterial}
                    className="flex items-center gap-2 px-3 py-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                  >
                    <Plus className="w-4 h-4" />
                    Add
                  </button>
                </div>

                {/* Invoice Summary */}
                <div className="border-t pt-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Labour</span>
                      <span>£{labourCost.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Materials</span>
                      <span>£{materialsCost.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>VAT (20%)</span>
                      <span>£{vat.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg border-t pt-2">
                      <span>Total</span>
                      <span>£{total.toFixed(2)}</span>
                    </div>
                  </div>
                  
                  <button className="w-full mt-4 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium">
                    Generate Invoice
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}