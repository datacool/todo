import { useState } from 'react'

export default function TodoInput({ onAdd }) {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState('medium')
  const [dueDate, setDueDate] = useState('')
  const [expanded, setExpanded] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    onAdd(text.trim(), priority, dueDate || null)
    setText('')
    setPriority('medium')
    setDueDate('')
    setExpanded(false)
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <form className="todo-input-form" onSubmit={handleSubmit}>
      <div className="input-row">
        <input
          className="todo-input"
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          onFocus={() => setExpanded(true)}
          placeholder="새 할 일 추가... (Enter로 추가)"
          autoFocus
        />
        <button type="submit" className="btn-add" disabled={!text.trim()}>
          +
        </button>
      </div>

      {expanded && (
        <div className="input-options">
          <div className="option-group">
            <span className="option-label">우선순위</span>
            {[
              { id: 'high',   label: '🔴 높음' },
              { id: 'medium', label: '🟡 보통' },
              { id: 'low',    label: '🟢 낮음' },
            ].map(p => (
              <button
                key={p.id}
                type="button"
                className={`priority-chip priority-${p.id} ${priority === p.id ? 'active' : ''}`}
                onClick={() => setPriority(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="option-group">
            <span className="option-label">마감일</span>
            <input
              type="date"
              className="due-date-input"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
              min={today}
            />
            {dueDate && (
              <button
                type="button"
                className="clear-date-btn"
                onClick={() => setDueDate('')}
              >
                ×
              </button>
            )}
          </div>
        </div>
      )}
    </form>
  )
}
