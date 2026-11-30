import TaskCard from './TaskCard.jsx';

export default function Column({
  column,
  tasks,
  onDelete,
  onDragStart,
  onDrop,
}) {
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div
      className="column"
      onDragOver={handleDragOver}
      onDrop={(e) => onDrop(e, column.id)}
    >
      <div className="column-header" style={{ borderTopColor: column.color }}>
        <h2>{column.title}</h2>
        <span className="count">{tasks.length}</span>
      </div>
      <div className="column-body">
        {tasks.length === 0 ? (
          <p className="empty-col">Drop tasks here</p>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={onDelete}
              onDragStart={onDragStart}
            />
          ))
        )}
      </div>
    </div>
  );
}
