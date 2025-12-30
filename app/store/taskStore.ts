import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Task, TaskCategory, TaskPriority, TaskStatus, User, AppSettings } from '../lib/types';

interface TaskStore {
  tasks: Task[];
  user: User | null;
  settings: AppSettings;
  searchQuery: string;
  selectedCategory: TaskCategory | 'all';
  selectedPriority: TaskPriority | 'all';
  selectedStatus: TaskStatus | 'all';
  
  // Task actions
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  
  // Filter actions
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: TaskCategory | 'all') => void;
  setSelectedPriority: (priority: TaskPriority | 'all') => void;
  setSelectedStatus: (status: TaskStatus | 'all') => void;
  
  // User actions
  setUser: (user: User) => void;
  
  // Settings actions
  updateSettings: (settings: Partial<AppSettings>) => void;
  toggleTheme: () => void;
  
  // Computed
  filteredTasks: () => Task[];
  taskStats: () => {
    total: number;
    completed: number;
    inProgress: number;
    todo: number;
  };
}

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: [],
      user: null,
      settings: {
        theme: 'light',
        notifications: true,
        defaultCategory: 'work',
        defaultPriority: 'medium',
      },
      searchQuery: '',
      selectedCategory: 'all',
      selectedPriority: 'all',
      selectedStatus: 'all',

      addTask: (taskData) => {
        const newTask: Task = {
          ...taskData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({ tasks: [...state.tasks, newTask] }));
      },

      updateTask: (id, updates) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { ...task, ...updates, updatedAt: new Date().toISOString() }
              : task
          ),
        }));
      },

      deleteTask: (id) => {
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        }));
      },

      setSearchQuery: (query) => set({ searchQuery: query }),
      setSelectedCategory: (category) => set({ selectedCategory: category }),
      setSelectedPriority: (priority) => set({ selectedPriority: priority }),
      setSelectedStatus: (status) => set({ selectedStatus: status }),

      setUser: (user) => set({ user }),

      updateSettings: (newSettings) =>
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        })),

      toggleTheme: () =>
        set((state) => ({
          settings: {
            ...state.settings,
            theme: state.settings.theme === 'light' ? 'dark' : 'light',
          },
        })),

      filteredTasks: () => {
        const { tasks, searchQuery, selectedCategory, selectedPriority, selectedStatus } = get();
        
        return tasks.filter((task) => {
          const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                               task.description.toLowerCase().includes(searchQuery.toLowerCase());
          const matchesCategory = selectedCategory === 'all' || task.category === selectedCategory;
          const matchesPriority = selectedPriority === 'all' || task.priority === selectedPriority;
          const matchesStatus = selectedStatus === 'all' || task.status === selectedStatus;
          
          return matchesSearch && matchesCategory && matchesPriority && matchesStatus;
        });
      },

      taskStats: () => {
        const { tasks } = get();
        return {
          total: tasks.length,
          completed: tasks.filter((t) => t.status === 'completed').length,
          inProgress: tasks.filter((t) => t.status === 'in-progress').length,
          todo: tasks.filter((t) => t.status === 'todo').length,
        };
      },
    }),
    {
      name: 'task-store',
    }
  )
);