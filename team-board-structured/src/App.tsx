import { useEffect, useState, FormEvent } from 'react';
import { COLUMNS, ColumnStatus, Task } from './types';

const STORAGE_KEY = 'team_board_tasks';
const MAX_TITLE_LENGTH = 80;

function isValidTask(item: unknown): item is Task {
  if (typeof item !== 'object' || item === null) return false;
  const obj = item as Record<string, unknown>;
  return (
    typeof obj.id === 'string' &&
    typeof obj.title === 'string' &&
    obj.title.trim().length > 0 &&
    obj.title.length <= MAX_TITLE_LENGTH &&
    typeof obj.createdAt === 'string' &&
    (obj.assignee === undefined || typeof obj.assignee === 'string') &&
    COLUMNS.includes(obj.status as ColumnStatus)
  );
}

function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidTask);
  } catch {
    return [];
  }
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);
  const [title, setTitle] = useState('');
  const [assignee, setAssignee] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage quota errors
    }
  }, [tasks]);

  function handleAddTask(e: FormEvent) {
    e.preventDefault();
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError('Title is required and cannot be empty or whitespace.');
      return;
    }

    if (trimmedTitle.length > MAX_TITLE_LENGTH) {
      setError(`Title must be ${MAX_TITLE_LENGTH} characters or fewer.`);
      return;
    }

    const trimmedAssignee = assignee.trim();
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: trimmedTitle,
      ...(trimmedAssignee ? { assignee: trimmedAssignee } : {}),
      createdAt: new Date().toLocaleDateString(),
      status: 'To do',
    };

    setTasks((prev) => [...prev, newTask]);
    setTitle('');
    setAssignee('');
    setError('');
  }

  function handleMoveTask(id: string, status: ColumnStatus) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, status } : task))
    );
  }

  function handleDeleteTask(id: string) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Team Board</h1>
      </header>

      <form className="task-form" onSubmit={handleAddTask} noValidate>
        <div className="form-row">
          <input
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error) setError('');
            }}
            maxLength={MAX_TITLE_LENGTH}
            placeholder="Task title (required, max 80 chars)"
            aria-label="Task title"
          />
          <input
            type="text"
            value={assignee}
            onChange={(e) => setAssignee(e.target.value)}
            placeholder="Assignee (optional)"
            aria-label="Assignee"
          />
          <button type="submit">Add Task</button>
        </div>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
      </form>

      <main className="board">
        {COLUMNS.map((column) => {
          const columnTasks = tasks.filter((t) => t.status === column);
          return (
            <section key={column} className="column" aria-label={column}>
              <h2 className="column-title">
                {column} <span className="count">({columnTasks.length})</span>
              </h2>
              <div className="task-list">
                {columnTasks.map((task) => (
                  <article key={task.id} className="task-card">
                    <p className="task-title">{task.title}</p>
                    <div className="task-meta">
                      <span>{task.assignee || 'Unassigned'}</span>
                      <span>{task.createdAt}</span>
                    </div>
                    <div className="task-actions">
                      <select
                        value={task.status}
                        onChange={(e) =>
                          handleMoveTask(task.id, e.target.value as ColumnStatus)
                        }
                        aria-label={`Move "${task.title}"`}
                      >
                        {COLUMNS.map((col) => (
                          <option key={col} value={col}>
                            {col}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        className="delete-btn"
                        onClick={() => handleDeleteTask(task.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}
