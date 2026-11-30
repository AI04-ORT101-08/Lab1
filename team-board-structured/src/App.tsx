import { FormEvent, useEffect, useState } from 'react';
import { COLUMNS, Task, TaskStatus } from './types';
import { formatDate, generateTaskId, loadTasks, saveTasks } from './storage';
import './App.css';

const MAX_TITLE_LENGTH = 80;
const STATUS_ORDER: TaskStatus[] = ['todo', 'doing', 'done'];

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks());
  const [title, setTitle] = useState('');
  const [assignee, setAssignee] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError('Task title is required and cannot be empty or spaces only.');
      return;
    }

    if (trimmedTitle.length > MAX_TITLE_LENGTH) {
      setError(
        `Task title must be at most ${MAX_TITLE_LENGTH} characters (currently ${trimmedTitle.length}).`
      );
      return;
    }

    const trimmedAssignee = assignee.trim();
    const newTask: Task = {
      id: generateTaskId(),
      title: trimmedTitle,
      ...(trimmedAssignee ? { assignee: trimmedAssignee } : {}),
      status: 'todo',
      createdAt: new Date().toISOString(),
    };

    setTasks((prev) => [newTask, ...prev]);
    setTitle('');
    setAssignee('');
    setError('');
  };

  const handleMove = (taskId: string, direction: -1 | 1) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task;
        const currentIndex = STATUS_ORDER.indexOf(task.status);
        const nextIndex = currentIndex + direction;
        if (nextIndex < 0 || nextIndex >= STATUS_ORDER.length) return task;
        return { ...task, status: STATUS_ORDER[nextIndex] };
      })
    );
  };

  const handleDelete = (taskId: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  };

  const trimmedLength = title.trim().length;

  return (
    <div className="container">
      <header className="page-header">
        <h1>Team Board</h1>
        <p className="subtitle">Track small team tasks across To do, Doing, and Done.</p>
      </header>

      <form className="task-form" onSubmit={handleSubmit} noValidate>
        <div className="form-fields">
          <div className="field field-title">
            <label htmlFor="task-title">
              Title <span className="required">*</span>
              <span className={`char-count ${trimmedLength > MAX_TITLE_LENGTH ? 'over-limit' : ''}`}>
                {trimmedLength}/{MAX_TITLE_LENGTH}
              </span>
            </label>
            <input
              id="task-title"
              type="text"
              placeholder="e.g. Write PRD draft"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError('');
              }}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'title-error' : undefined}
            />
            {error && (
              <p id="title-error" className="error-message" role="alert">
                {error}
              </p>
            )}
          </div>

          <div className="field field-assignee">
            <label htmlFor="task-assignee">Assignee (optional)</label>
            <input
              id="task-assignee"
              type="text"
              placeholder="e.g. Lan"
              value={assignee}
              onChange={(e) => setAssignee(e.target.value)}
            />
          </div>

          <div className="field field-submit">
            <button type="submit" className="btn-add">
              Add task
            </button>
          </div>
        </div>
      </form>

      <main className="board">
        {COLUMNS.map((column, colIndex) => {
          const columnTasks = tasks.filter((task) => task.status === column.status);
          return (
            <section key={column.status} className="column" aria-label={column.label}>
              <div className="column-header">
                <h2>{column.label}</h2>
                <span className="column-count">{columnTasks.length}</span>
              </div>

              <div className="task-list">
                {columnTasks.length === 0 ? (
                  <p className="empty-state">No tasks yet.</p>
                ) : (
                  columnTasks.map((task) => (
                    <article key={task.id} className="task-card">
                      <p className="task-title">{task.title}</p>
                      <div className="task-meta">
                        <span>{task.assignee ? `Assignee: ${task.assignee}` : 'Unassigned'}</span>
                        <span>{formatDate(task.createdAt)}</span>
                      </div>
                      <div className="task-actions">
                        <button
                          type="button"
                          className="btn-move"
                          disabled={colIndex === 0}
                          onClick={() => handleMove(task.id, -1)}
                          aria-label={`Move ${task.title} left`}
                        >
                          ← Left
                        </button>
                        <button
                          type="button"
                          className="btn-move"
                          disabled={colIndex === COLUMNS.length - 1}
                          onClick={() => handleMove(task.id, 1)}
                          aria-label={`Move ${task.title} right`}
                        >
                          Right →
                        </button>
                        <button
                          type="button"
                          className="btn-delete"
                          onClick={() => handleDelete(task.id)}
                          aria-label={`Delete ${task.title}`}
                        >
                          Delete
                        </button>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}
