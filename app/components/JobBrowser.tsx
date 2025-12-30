'use client';

import { useState } from 'react';
import { Search, MapPin, Calendar, DollarSign, Send } from 'lucide-react';
import { JobOrder, Application } from '../types';

interface JobBrowserProps {
  jobs: JobOrder[];
  applications: Application[];
  onApply: (application: Omit<Application, 'id' | 'appliedAt'>) => void;
  contractorId: string;
}

export default function JobBrowser({ jobs, applications, onApply, contractorId }: JobBrowserProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showApplicationForm, setShowApplicationForm] = useState<string | null>(null);
  const [applicationData, setApplicationData] = useState({
    proposedBudget: '',
    coverLetter: '',
    estimatedDuration: '',
  });

  const filteredJobs = jobs.filter(job => 
    job.status === 'open' && 
    (job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
     job.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
     job.location.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const hasApplied = (jobId: string) => 
    applications.some(app => app.jobOrderId === jobId && app.contractorId === contractorId);

  const handleApply = (jobId: string) => {
    const application = {
      jobOrderId: jobId,
      contractorId,
      proposedBudget: parseFloat(applicationData.proposedBudget),
      coverLetter: applicationData.coverLetter,
      estimatedDuration: applicationData.estimatedDuration,
      status: 'pending' as const,
    };
    
    onApply(application);
    setShowApplicationForm(null);
    setApplicationData({ proposedBudget: '', coverLetter: '', estimatedDuration: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Browse Jobs</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Search jobs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 input-field w-64"
          />
        </div>
      </div>

      <div className="grid gap-6">
        {filteredJobs.map((job) => (
          <div key={job.id} className="card">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{job.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mt-1">{job.description}</p>
                
                <div className="flex items-center space-x-4 mt-3 text-sm text-gray-500 dark:text-gray-400">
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
                
                {job.requirements.length > 0 && (
                  <div className="mt-3">
                    <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">Requirements:</p>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {job.requirements.map((req, index) => (
                        <span key={index} className="bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded text-xs">
                          {req}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="ml-4">
                {hasApplied(job.id) ? (
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm">
                    Applied
                  </span>
                ) : (
                  <button
                    onClick={() => setShowApplicationForm(job.id)}
                    className="btn-primary flex items-center space-x-2"
                  >
                    <Send size={16} />
                    <span>Apply</span>
                  </button>
                )}
              </div>
            </div>

            {showApplicationForm === job.id && (
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-slate-600">
                <h4 className="text-md font-semibold mb-4 text-gray-900 dark:text-white">Submit Application</h4>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Proposed Budget ($)
                      </label>
                      <input
                        type="number"
                        value={applicationData.proposedBudget}
                        onChange={(e) => setApplicationData({ 
                          ...applicationData, 
                          proposedBudget: e.target.value 
                        })}
                        className="input-field mt-1"
                        placeholder="Enter your proposed budget"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Estimated Duration
                      </label>
                      <input
                        type="text"
                        value={applicationData.estimatedDuration}
                        onChange={(e) => setApplicationData({ 
                          ...applicationData, 
                          estimatedDuration: e.target.value 
                        })}
                        className="input-field mt-1"
                        placeholder="e.g., 2 weeks, 1 month"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Cover Letter
                    </label>
                    <textarea
                      value={applicationData.coverLetter}
                      onChange={(e) => setApplicationData({ 
                        ...applicationData, 
                        coverLetter: e.target.value 
                      })}
                      className="input-field mt-1"
                      rows={4}
                      placeholder="Tell us why you're the right fit for this job..."
                      required
                    />
                  </div>
                  <div className="flex space-x-3">
                    <button
                      onClick={() => handleApply(job.id)}
                      className="btn-primary"
                    >
                      Submit Application
                    </button>
                    <button
                      onClick={() => setShowApplicationForm(null)}
                      className="btn-secondary"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}