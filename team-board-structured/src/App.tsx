import { useEffect, useState, FormEvent } from "react";
import { COLUMNS, MAX_TITLE, Status, Task, loadTasks, saveTasks } from "./storage";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);
  const [title, setTitle] = useState("");
  const [assignee, setAssignee] = useState("");
  const [error, setError] = useState("");

  useEffect(() => saveTasks(tasks), [tasks]);

  function add(e: FormEvent) {
    e.preventDefault();
    const t = title.trim();
    if (!t) return setError("Title is required.");
    if (t.length > MAX_TITLE) return setError(`Title must be at most ${MAX_TITLE} characters.`);
    const a = assignee.trim();
    setTasks([...tasks, { id: crypto.randomUUID(), title: t, assignee: a || undefined, status: "todo", created: new Date().toISOString() }]);
    setTitle(""); setAssignee(""); setError("");
  }
  const move = (id: string, status: Status) => setTasks(tasks.map(t => t.id === id ? { ...t, status } : t));
  const remove = (id: string) => setTasks(tasks.filter(t => t.id !== id));

  return (
    <main>
      <h1>Team Board</h1>
      <form onSubmit={add}>
        <input placeholder="Task title" value={title} onChange={e => setTitle(e.target.value)} aria-label="Title" />
        <input placeholder="Assignee (optional)" value={assignee} onChange={e => setAssignee(e.target.value)} aria-label="Assignee" />
        <button type="submit">Add</button>
      </form>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="board">
        {COLUMNS.map(col => (
          <section key={col.key}>
            <h2>{col.label} ({tasks.filter(t => t.status === col.key).length})</h2>
            {tasks.filter(t => t.status === col.key).map(t => (
              <article key={t.id}>
                <strong>{t.title}</strong>
                <small>{t.assignee ?? "Unassigned"} · {new Date(t.created).toLocaleDateString()}</small>
                <div>
                  {COLUMNS.filter(c => c.key !== t.status).map(c => (
                    <button key={c.key} onClick={() => move(t.id, c.key)}>? {c.label}</button>
                  ))}
                  <button onClick={() => remove(t.id)}>Delete</button>
                </div>
              </article>
            ))}
          </section>
        ))}
      </div>
    </main>
  );
}
