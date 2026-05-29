const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

class TaskService {
  constructor() {
    this.key = 'tasks'
  }

  _all() {
    return JSON.parse(localStorage.getItem(this.key) || '[]')
  }

  _save(tasks) {
    localStorage.setItem(this.key, JSON.stringify(tasks))
  }

  getAll() {
    const user = JSON.parse(localStorage.getItem('user'))
    const all = this._all()
    const userTasks = all.filter(t => t.user === user?.id)
    return { data: { tasks: userTasks } }
  }

  create(data) {
    const user = JSON.parse(localStorage.getItem('user'))
    const all = this._all()
    const task = {
      _id: Date.now().toString(),
      title: data.title,
      description: data.description || '',
      priority: data.priority || 'medium',
      category: data.category || 'personal',
      dueDate: data.dueDate || null,
      completed: false,
      starred: false,
      user: user.id,
      createdAt: new Date().toISOString(),
    }
    all.unshift(task)
    this._save(all)
    return { data: { task } }
  }

  update(id, data) {
    const all = this._all()
    const updated = all.map(t => (t._id === id ? { ...t, ...data } : t))
    this._save(updated)
    const task = updated.find(t => t._id === id)
    return { data: { task } }
  }

  delete(id) {
    const all = this._all()
    const filtered = all.filter(t => t._id !== id)
    this._save(filtered)
  }

  toggleStar(id) {
    const all = this._all()
    const updated = all.map(t =>
      t._id === id ? { ...t, starred: !t.starred } : t
    )
    this._save(updated)
    const task = updated.find(t => t._id === id)
    return { data: { task } }
  }
}

export const taskService = new TaskService()