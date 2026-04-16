import { useState, useRef, useEffect } from 'react'

const PRIORITY_LABELS = { high: '높음', medium: '보통', low: '낮음' }

function isOverdue(dueDate) {
  if (!dueDate) return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return new Date(dueDate) < today
}

function formatDate(dateStr) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('ko-KR', { month: 'short', day: 'numeric' })
}

export default function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  const [editing, setEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const inputRef = useRef(null)

  useEffect(() => {
    if (editing) inputRef.current?.focus()
  }, [editing])

  const startEdit = () => {
    if (todo.completed) return
    setEditText(todo.text)
    setEditing(true)
  }

  const commitEdit = () => {
    const trimmed = editText.trim()
    if (trimmed && trimmed !== todo.text) {
      onEdit(todo.id, trimmed)
    } else {
      setEditText(todo.text)
    }
    setEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') commitEdit()
    if (e.key === 'Escape') {
      setEditText(todo.text)
      setEditing(false)
    }
  }

  const overdue = isOverdue(todo.dueDate) && !todo.completed

  return (
    <li className={[
      'todo-item',
      todo.completed ? 'completed' : '',
      overdue ? 'overdue' : '',
    ].filter(Boolean).join(' ')}>

      <button
        className={`todo-check ${todo.completed ? 'checked' : ''}`}
        onClick={() => onToggle(todo.id)}
        title={todo.completed ? '완료 취소' : '완료로 표시'}
      >
        {todo.completed && <span className="check-icon">✓</span>}
      </button>

      <div className="todo-body">
        {editing ? (
          <input
            ref={inputRef}
            className="todo-edit-input"
            value={editText}
            onChange={e => setEditText(e.target.value)}
            onBlur={commitEdit}
            onKeyDown={handleKeyDown}
          />
        ) : (
          <span
            className="todo-text"
            onDoubleClick={startEdit}
            title={todo.completed ? '' : '더블클릭으로 편집'}
          >
            {todo.text}
          </span>
        )}

        <div className="todo-meta">
          <span className={`priority-badge priority-${todo.priority}`}>
            {PRIORITY_LABELS[todo.priority]}
          </span>
          {todo.dueDate && (
            <span className={`due-date-badge ${overdue ? 'overdue-date' : ''}`}>
              {overdue ? '⚠️ 기한 초과 · ' : '📅 '}
              {formatDate(todo.dueDate)}
            </span>
          )}
        </div>
      </div>

      <button
        className="todo-delete"
        onClick={() => onDelete(todo.id)}
        title="삭제"
      >
        ×
      </button>
    </li>
  )
}
