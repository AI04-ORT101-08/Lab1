import Column from './Column.jsx';

export default function Board({
  columns,
  tasks,
  onDelete,
  onMoveTask,
}) {
  const handleDragStart = (e, taskId) => {
    e.dataTransfer.setData('text/plain', taskId);
  };

  const handleDrop = (e, targetColumnId) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/plain');
    if (taskId) {
      onMoveTask(taskId, targetColumnId);
    }
  };

  return (
    <main className="board">
      {columns.map((col) => (
        <Column
          key={col.id}
          column={col}
          tasks={tasks.filter((t) => t.status === col.id)}
          onDelete={onDelete}
          onDragStart={handleDragStart}
          onDrop={handleDrop}
        />
      ))}
    </main>
  );
}
