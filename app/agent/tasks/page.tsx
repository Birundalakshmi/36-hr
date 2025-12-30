'use client'

import AgentLayout from '../layout'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Badge } from '../../components/ui/badge'
import { 
  Search, 
  Filter, 
  Plus, 
  Clock, 
  User, 
  Calendar,
  MoreHorizontal
} from 'lucide-react'

export default function TasksPage() {
  const tasks = [
    {
      id: 'TSK-001',
      title: 'Website Redesign Project',
      description: 'Complete redesign of company website with modern UI/UX',
      assignee: 'John Smith',
      priority: 'high',
      status: 'in-progress',
      dueDate: '2024-02-15',
      createdAt: '2024-01-20',
      progress: 65
    },
    {
      id: 'TSK-002',
      title: 'Database Migration',
      description: 'Migrate legacy database to new cloud infrastructure',
      assignee: 'Sarah Johnson',
      priority: 'urgent',
      status: 'pending',
      dueDate: '2024-02-10',
      createdAt: '2024-01-18',
      progress: 0
    },
    {
      id: 'TSK-003',
      title: 'Mobile App Testing',
      description: 'Comprehensive testing of mobile application features',
      assignee: 'Mike Davis',
      priority: 'medium',
      status: 'completed',
      dueDate: '2024-02-05',
      createdAt: '2024-01-15',
      progress: 100
    },
    {
      id: 'TSK-004',
      title: 'API Documentation',
      description: 'Create comprehensive API documentation for developers',
      assignee: 'Emma Wilson',
      priority: 'low',
      status: 'in-progress',
      dueDate: '2024-02-20',
      createdAt: '2024-01-22',
      progress: 30
    },
    {
      id: 'TSK-005',
      title: 'Security Audit',
      description: 'Conduct security audit of all system components',
      assignee: null,
      priority: 'high',
      status: 'pending',
      dueDate: '2024-02-12',
      createdAt: '2024-01-25',
      progress: 0
    }
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
      case 'high': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300'
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      default: return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      case 'in-progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
      case 'pending': return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300'
      default: return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300'
    }
  }

  return (
    <AgentLayout currentPage="tasks">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Task Management</h2>
            <p className="text-slate-600 dark:text-slate-400">Monitor and assign tasks to agents</p>
          </div>
          <Button className="bg-indigo-600 hover:bg-indigo-700">
            <Plus className="w-4 h-4 mr-2" />
            Create Task
          </Button>
        </div>

        {/* Filters */}
        <Card className="bg-white dark:bg-slate-800">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <Input
                  placeholder="Search tasks..."
                  className="pl-10 bg-slate-50 dark:bg-slate-700"
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">All Status</Button>
                <Button variant="outline" size="sm">All Priority</Button>
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Task Queue */}
        <div className="grid gap-4">
          {tasks.map((task) => (
            <Card key={task.id} className="bg-white dark:bg-slate-800 hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-mono text-slate-500">{task.id}</span>
                      <Badge className={getPriorityColor(task.priority)}>
                        {task.priority}
                      </Badge>
                      <Badge className={getStatusColor(task.status)}>
                        {task.status.replace('-', ' ')}
                      </Badge>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                      {task.title}
                    </h3>
                    
                    <p className="text-slate-600 dark:text-slate-400 mb-4">
                      {task.description}
                    </p>
                    
                    <div className="flex items-center gap-6 text-sm text-slate-500">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        <span>{task.assignee || 'Unassigned'}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>Due {new Date(task.dueDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>Created {new Date(task.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    
                    {task.status === 'in-progress' && (
                      <div className="mt-4">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-slate-600 dark:text-slate-400">Progress</span>
                          <span className="text-slate-900 dark:text-white font-medium">{task.progress}%</span>
                        </div>
                        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                          <div 
                            className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${task.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AgentLayout>
  )
}