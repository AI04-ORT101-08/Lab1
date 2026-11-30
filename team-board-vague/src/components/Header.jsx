export default function Header({
  search,
  onSearchChange,
  priorityFilter,
  onPriorityFilterChange,
  darkMode,
  onToggleDarkMode,
  onOpenModal,
}) {
  return (
    <header className="header">
      <div className="header-brand">
        <h1>TeamFlow</h1>
        <span className="badge">Workspace</span>
      </div>
      <div className="header-controls">
        <input
          type="text"
          className="search-input"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <select
          className="filter-select"
          value={priorityFilter}
          onChange={(e) => onPriorityFilterChange(e.target.value)}
        >
          <option value="All">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        <button className="btn-secondary" onClick={onToggleDarkMode}>
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
        <button className="btn-primary" onClick={onOpenModal}>
          + New Task
        </button>
      </div>
    </header>
  );
}
