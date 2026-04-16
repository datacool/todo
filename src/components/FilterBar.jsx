export default function FilterBar({
  filter, onFilterChange,
  sortBy, onSortChange,
  activeCount, completedCount, totalCount,
  onClearCompleted,
}) {
  const tabs = [
    { id: 'all',       label: '전체',   count: totalCount },
    { id: 'active',    label: '진행 중', count: activeCount },
    { id: 'completed', label: '완료',   count: completedCount },
  ]

  return (
    <div className="filter-bar">
      <div className="filter-row">
        <div className="filter-tabs">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`filter-tab ${filter === tab.id ? 'active' : ''}`}
              onClick={() => onFilterChange(tab.id)}
            >
              {tab.label}
              <span className="tab-count">{tab.count}</span>
            </button>
          ))}
        </div>

        <select
          className="sort-select"
          value={sortBy}
          onChange={e => onSortChange(e.target.value)}
        >
          <option value="created">최신순</option>
          <option value="priority">우선순위순</option>
          <option value="due">마감일순</option>
        </select>
      </div>

      {completedCount > 0 && (
        <button className="clear-completed-btn" onClick={onClearCompleted}>
          완료 항목 {completedCount}개 모두 삭제
        </button>
      )}
    </div>
  )
}
