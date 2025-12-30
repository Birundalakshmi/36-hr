'use client';

import { User, LogOut, Briefcase, FileText, DollarSign } from 'lucide-react';
import { User as UserType } from '../types';

interface NavbarProps {
  user: UserType | null;
  onLogout: () => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function Navbar({ user, onLogout, activeTab, onTabChange }: NavbarProps) {
  if (!user) return null;

  const agentTabs = [
    { id: 'jobs', label: 'Job Orders', icon: Briefcase },
    { id: 'applications', label: 'Applications', icon: FileText },
  ];

  const contractorTabs = [
    { id: 'browse', label: 'Browse Jobs', icon: Briefcase },
    { id: 'my-jobs', label: 'My Jobs', icon: FileText },
    { id: 'invoices', label: 'Invoices', icon: DollarSign },
  ];

  const tabs = user.role === 'agent' ? agentTabs : contractorTabs;

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-gray-900">
              Contractor Management
            </h1>
          </div>
          
          <div className="flex items-center space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium ${
                    activeTab === tab.id
                      ? 'bg-primary text-white'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Icon size={16} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <User size={16} className="text-gray-500" />
              <span className="text-sm text-gray-700">{user.name}</span>
              <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                {user.role}
              </span>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center space-x-1 text-gray-500 hover:text-gray-700"
            >
              <LogOut size={16} />
              <span className="text-sm">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}