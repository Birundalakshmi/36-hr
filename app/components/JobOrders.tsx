'use client';

import { useState } from 'react';
import { Plus, Edit, Trash2, MapPin, Calendar, DollarSign } from 'lucide-react';
import { JobOrder } from '../types';

interface JobOrdersProps {
  jobs: JobOrder[];
  onCreateJob: (job: Omit<JobOrder, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onUpdateJob: (id: string, job: Partial<JobOrder>) => void;
  onDeleteJob: (id: string) => void;
}

export default function JobOrders({ jobs, onCreateJob, onUpdateJob, onDeleteJob }: JobOrdersProps) {
  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState<JobOrder | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    budget: '',
    deadline: '',
    requirements: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const jobData = {
      ...formData,
      budget: parseFloat(formData.budget),
      requirements: formData.requirements.split(',').map(r => r.trim()),
      status: 'open' as const,
      agentId: 'current-agent',
    };

    if (editingJob) {
      onUpdateJob(editingJob.id, jobData);
      setEditingJob(null);
    } else {
      onCreateJob(jobData);
    }
    
    setFormData({ title: '', description: '', location: '', budget: '', deadline: '', requirements: '' });
    setShowForm(false);
  };

  const handleEdit = (job: JobOrder) => {
    setEditingJob(job);
    setFormData({
      title: job.title,
      description: job.description,
      location: job.location,
      budget: job.budget.toString(),
      deadline: job.deadline,
      requirements: job.requirements.join(', '),
    });
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Job Orders</h2>
        <button
          onClick={() => setShowForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus size={16} />
          <span>Create Job Order</span>
        </button>
      </div>

      {showForm && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">
            {editingJob ? 'Edit Job Order' : 'Create New Job Order'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="input-field mt-1"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Location</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="input-field mt-1"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Budget ($)</label>
                <input
                  type="number"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className="input-field mt-1"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Deadline</label>
                <input
                  type="date"
                  value={formData.deadline}
                  onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                  className="input-field mt-1"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="input-field mt-1"
                rows={3}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Requirements (comma-separated)
              </label>
              <input
                type="text"
                value={formData.requirements}
                onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                className="input-field mt-1"
                placeholder="React, TypeScript, 3+ years experience"
              />
            </div>
            <div className="flex space-x-3">
              <button type="submit" className="btn-primary">
                {editingJob ? 'Update' : 'Create'} Job Order
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingJob(null);
                  setFormData({ title: '', description: '', location: '', budget: '', deadline: '', requirements: '' });
                }}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid gap-6">
        {jobs.map((job) => (
          <div key={job.id} className="card">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
                <p className="text-gray-600 mt-1">{job.description}</p>
                
                <div className="flex items-center space-x-4 mt-3 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <MapPin size={14} />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <DollarSign size={14} />
                    <span>${job.budget.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar size={14} />
                    <span>{new Date(job.deadline).toLocaleDateString()}</span>
                  </div>
                </div>
                
                <div className="mt-3">
                  <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                    job.status === 'open' ? 'bg-green-100 text-green-800' :
                    job.status === 'assigned' ? 'bg-blue-100 text-blue-800' :
                    job.status === 'in-progress' ? 'bg-yellow-100 text-yellow-800' :
                    job.status === 'completed' ? 'bg-gray-100 text-gray-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {job.status.replace('-', ' ').toUpperCase()}
                  </span>
                </div>
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEdit(job)}
                  className="p-2 text-gray-400 hover:text-blue-600"
                >
                  <Edit size={16} />
                </button>
                <button
                  onClick={() => onDeleteJob(job.id)}
                  className="p-2 text-gray-400 hover:text-red-600"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}