'use client'

import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Button } from '../../components/ui/button'
import { TaskForm } from '../../components/task-form'
import Link from 'next/link'

export default function NewTask() {
  const [showForm, setShowForm] = useState(true)

  return (
    <div className="p-6">
      <div className="flex items-center mb-6">
        <Link href="/dashboard">
          <Button variant="ghost" size="icon" className="mr-4">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold">Create New Task</h1>
          <p className="text-muted-foreground">Add a new task to your list</p>
        </div>
      </div>

      {showForm && (
        <div className="max-w-md">
          <TaskForm onClose={() => setShowForm(false)} />
        </div>
      )}
    </div>
  )
}