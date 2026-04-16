import { useState, useEffect, useCallback } from 'react'
import './App.css'
import TodoInput from './components/TodoInput'
import TodoItem from './components/TodoItem'
import FilterBar from './components/FilterBar'

const STORAGE_KEY = 'todo-app-v1'

function loadTodos() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 }

export default function App() {
  const [todos, setTodos] = useState(loadTodos)
  const [filter, setFilter] = useState('all')   // 'all' | 'active' | 'completed'
  const [sortBy, setSortBy] = useState('created') // 'created' | 'priority' | 'due'

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  const addTodo = useCallback((text, priority, dueDate) => {
    setTodos(prev => [{
      id: crypto.randomUUID(),
      text: text.trim(),
      completed: false,
      priority: priority || 'medium',
      dueDate: dueDate || null,
      createdAt: Date.now(),
    }, ...prev])
  }, [])

  const toggleTodo = useCallback((id) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }, [])

  const editTodo = useCallback((id, text) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, text } : t))
  }, [])

  const deleteTodo = useCallback((id) => {
    setTodos(prev => prev.filter(t => t.id !== id))
  }, [])

  const clearCompleted = useCallback(() => {
    setTodos(prev => prev.filter(t => !t.completed))
  }, [])

  const filtered = todos
    .filter(t => {
      if (filter === 'active') return !t.completed
      if (filter === 'completed') return t.completed
      return true
    })
    .sort((a, b) => {
      if (sortBy === 'priority') return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
      if (sortBy === 'due') {
        if (!a.dueDate && !b.dueDate) return 0
        if (!a.dueDate) return 1
        if (!b.dueDate) return -1
        return new Date(a.dueDate) - new Date(b.dueDate)
      }
      return b.createdAt - a.createdAt
    })

  const activeCount = todos.filter(t => !t.completed).length
  const completedCount = todos.filter(t => t.completed).length

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">TODO</h1>
        <p className="app-subtitle">할 일을 체계적으로 관리하세요</p>
      </header>

      <main className="app-main">
        <TodoInput onAdd={addTodo} />

        <FilterBar
          filter={filter}
          onFilterChange={setFilter}
          sortBy={sortBy}
          onSortChange={setSortBy}
          activeCount={activeCount}
          completedCount={completedCount}
          totalCount={todos.length}
          onClearCompleted={clearCompleted}
        />

        {filtered.length === 0 ? (
          <div className="empty-state">
            {filter === 'all'
              ? '✏️ 첫 번째 할 일을 추가해보세요!'
              : filter === 'active'
              ? '🎉 남은 할 일이 없습니다!'
              : '📭 완료된 항목이 없습니다.'}
          </div>
        ) : (
          <ul className="todo-list">
            {filtered.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onEdit={editTodo}
                onDelete={deleteTodo}
              />
            ))}
          </ul>
        )}
      </main>
    </div>
  )
}
