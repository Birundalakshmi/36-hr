'use client';

import { CheckCircle, XCircle, Clock, User, DollarSign, Calendar } from 'lucide-react';
import { Application, JobOrder } from '../types';

interface ApplicationsProps {
  applications: Application[];
  jobs: JobOrder[];
  onUpdateApplication: (id: string, status: 'approved' | 'rejected') => void;
}

export default function Applications({ applications, jobs, onUpdateApplication }: ApplicationsProps) {
  const getJobTitle = (jobId: string) => {
    const job = jobs.find(j => j.id === jobId);
    return job?.title || 'Unknown Job';
  };

  const getJobBudget = (jobId: string) => {
    const job = jobs.find(j => j.id === jobId);
    return job?.budget || 0;
  };

  const pendingApplications = applications.filter(app => app.status === 'pending');
  const reviewedApplications = applications.filter(app => app.status !== 'pending');

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Applications</h2>

      {pendingApplications.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Pending Review</h3>
          <div className="grid gap-4">
            {pendingApplications.map((application) => (
              <div key={application.id} className="card">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="text-lg font-semibold text-gray-900">
                        {getJobTitle(application.jobOrderId)}
                      </h4>
                      <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">
                        PENDING
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <User size={14} />
                        <span>Contractor ID: {application.contractorId}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <DollarSign size={14} />
                        <span>
                          Proposed: ${application.proposedBudget.toLocaleString()} 
                          (Original: ${getJobBudget(application.jobOrderId).toLocaleString()})
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Calendar size={14} />
                        <span>Duration: {application.estimatedDuration}</span>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <p className="text-sm font-medium text-gray-700 mb-2">Cover Letter:</p>
                      <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
                        {application.coverLetter}
                      </p>
                    </div>
                    
                    <p className="text-xs text-gray-500">
                      Applied: {new Date(application.appliedAt).toLocaleString()}
                    </p>
                  </div>
                  
                  <div className="flex space-x-2 ml-4">
                    <button
                      onClick={() => onUpdateApplication(application.id, 'approved')}
                      className="flex items-center space-x-1 bg-green-600 text-white px-3 py-2 rounded hover:bg-green-700"
                    >
                      <CheckCircle size={16} />
                      <span>Approve</span>
                    </button>
                    <button
                      onClick={() => onUpdateApplication(application.id, 'rejected')}
                      className="flex items-center space-x-1 bg-red-600 text-white px-3 py-2 rounded hover:bg-red-700"
                    >
                      <XCircle size={16} />
                      <span>Reject</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {reviewedApplications.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Reviewed Applications</h3>
          <div className="grid gap-4">
            {reviewedApplications.map((application) => (
              <div key={application.id} className="card">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="text-lg font-semibold text-gray-900">
                        {getJobTitle(application.jobOrderId)}
                      </h4>
                      <span className={`px-2 py-1 rounded text-xs ${
                        application.status === 'approved' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {application.status.toUpperCase()}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <User size={14} />
                        <span>Contractor ID: {application.contractorId}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <DollarSign size={14} />
                        <span>Budget: ${application.proposedBudget.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Calendar size={14} />
                        <span>Duration: {application.estimatedDuration}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {applications.length === 0 && (
        <div className="text-center py-12">
          <Clock size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-500">No applications yet</p>
        </div>
      )}
    </div>
  );
}