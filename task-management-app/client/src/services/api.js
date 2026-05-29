import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// Create API instance (won't be used since we're using localStorage)
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Tasks service using localStorage
export const tasksService = {
  getAll: () => {
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]')
    const user = JSON.parse(localStorage.getItem('user'))
    const userTasks = tasks.filter(t => t.user === user?.id)
    return { data: { tasks: userTasks } }
  },

  create: (data) => {
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]')
    const user = JSON.parse(localStorage.getItem('user'))
    
    const newTask = {
      _id: Date.now().toString(),
      ...data,
      user: user.id,
      completed: false,
      createdAt: new Date().toISOString()
    }
    
    tasks.push(newTask)
    localStorage.setItem('tasks', JSON.stringify(tasks))
    
    return { data: { task: newTask } }
  },

  update: (id, data) => {
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]')
    const updatedTasks = tasks.map(task => 
      task._id === id ? { ...task, ...data } : task
    )
    localStorage.setItem('tasks', JSON.stringify(updatedTasks))
    
    const updatedTask = updatedTasks.find(t => t._id === id)
    return { data: { task: updatedTask } }
  },

  delete: (id) => {
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]')
    const filteredTasks = tasks.filter(task => task._id !== id)
    localStorage.setItem('tasks', JSON.stringify(filteredTasks))
    
    return { data: { message: 'Task deleted' } }
  }
}

export const tasksAPI = {
  getAll: (params) => tasksService.getAll(),
  create: (data) => tasksService.create(data),
  update: (id, data) => tasksService.update(id, data),
  delete: (id) => tasksService.delete(id)
}

export default api