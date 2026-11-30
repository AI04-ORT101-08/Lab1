export default function TaskCard({ task, onDelete, onDragStart }) {
  return (
    <div
      className="task-card"
      draggable
      onDragStart={(e) => onDragStart(e, task.id)}
    >
      <div className="task-card-top">
        <span className={`priority priority-${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
        {task.tag && <span className="tag">{task.tag}</span>}
        <button
          className="delete-icon"
          title="Delete task"
          onClick={() => onDelete(task.id)}
        >
          ×
        </button>
      </div>
      <h3 className="task-title">{task.title}</h3>
      {task.description && <p className="task-desc">{task.description}</p>}
      <div className="task-footer">
        <span className="assignee">{task.assignee || 'Unassigned'}</span>
        <span className="date">{task.createdAt}</span>
      </div>
    </div>
  );
}
