'use client'

import AgentLayout from '../layout'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { 
  Search, 
  Filter, 
  MoreHorizontal, 
  Eye, 
  Edit, 
  Trash2,
  Plus,
  Dot
} from 'lucide-react'

export default function AgentsPage() {
  const agents = [
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@example.com',
      status: 'online',
      tasksCompleted: 45,
      rating: 4.8,
      joinDate: '2024-01-15',
      lastActive: '2 minutes ago'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah.johnson@example.com',
      status: 'busy',
      tasksCompleted: 32,
      rating: 4.9,
      joinDate: '2024-02-03',
      lastActive: '5 minutes ago'
    },
    {
      id: 3,
      name: 'Mike Davis',
      email: 'mike.davis@example.com',
      status: 'offline',
      tasksCompleted: 28,
      rating: 4.6,
      joinDate: '2024-01-28',
      lastActive: '2 hours ago'
    },
    {
      id: 4,
      name: 'Emma Wilson',
      email: 'emma.wilson@example.com',
      status: 'online',
      tasksCompleted: 51,
      rating: 4.7,
      joinDate: '2023-12-10',
      lastActive: '1 minute ago'
    },
    {
      id: 5,
      name: 'David Brown',
      email: 'david.brown@example.com',
      status: 'away',
      tasksCompleted: 39,
      rating: 4.5,
      joinDate: '2024-01-20',
      lastActive: '30 minutes ago'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500'
      case 'busy': return 'bg-amber-500'
      case 'away': return 'bg-slate-400'
      case 'offline': return 'bg-red-500'
      default: return 'bg-slate-400'
    }
  }

  return (
    <AgentLayout currentPage="agents">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Agent Management</h2>
            <p className="text-slate-600 dark:text-slate-400">Manage and monitor your agent workforce</p>
          </div>
          <Button className="bg-indigo-600 hover:bg-indigo-700">
            <Plus className="w-4 h-4 mr-2" />
            Add Agent
          </Button>
        </div>

        {/* Filters */}
        <Card className="bg-white dark:bg-slate-800">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <Input
                  placeholder="Search agents..."
                  className="pl-10 bg-slate-50 dark:bg-slate-700"
                />
              </div>
              <Button variant="outline" className="flex items-center">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Agents Table */}
        <Card className="bg-white dark:bg-slate-800">
          <CardHeader>
            <CardTitle>All Agents ({agents.length})</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 dark:bg-slate-700">
                  <tr>
                    <th className="text-left py-3 px-6 text-sm font-medium text-slate-600 dark:text-slate-400">
                      Agent
                    </th>
                    <th className="text-left py-3 px-6 text-sm font-medium text-slate-600 dark:text-slate-400">
                      Status
                    </th>
                    <th className="text-left py-3 px-6 text-sm font-medium text-slate-600 dark:text-slate-400">
                      Tasks Completed
                    </th>
                    <th className="text-left py-3 px-6 text-sm font-medium text-slate-600 dark:text-slate-400">
                      Rating
                    </th>
                    <th className="text-left py-3 px-6 text-sm font-medium text-slate-600 dark:text-slate-400">
                      Last Active
                    </th>
                    <th className="text-left py-3 px-6 text-sm font-medium text-slate-600 dark:text-slate-400">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                  {agents.map((agent) => (
                    <tr key={agent.id} className="hover:bg-slate-50 dark:hover:bg-slate-700">
                      <td className="py-4 px-6">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
                            <span className="text-white text-sm font-medium">
                              {agent.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div className="ml-3">
                            <p className="text-sm font-medium text-slate-900 dark:text-white">
                              {agent.name}
                            </p>
                            <p className="text-sm text-slate-500">
                              {agent.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center">
                          <div className={`w-2 h-2 rounded-full ${getStatusColor(agent.status)} mr-2`}></div>
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-300 capitalize">
                            {agent.status}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="text-sm text-slate-900 dark:text-white">
                          {agent.tasksCompleted}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center">
                          <span className="text-sm text-slate-900 dark:text-white mr-1">
                            {agent.rating}
                          </span>
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <svg
                                key={i}
                                className={`w-4 h-4 ${
                                  i < Math.floor(agent.rating) ? 'text-yellow-400' : 'text-slate-300'
                                }`}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="text-sm text-slate-500">
                          {agent.lastActive}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </AgentLayout>
  )
}