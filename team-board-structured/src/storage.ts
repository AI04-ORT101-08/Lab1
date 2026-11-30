export type Status = "todo" | "doing" | "done";
export interface Task { id: string; title: string; assignee?: string; status: Status; created: string }
export const COLUMNS: { key: Status; label: string }[] = [
  { key: "todo", label: "To do" }, { key: "doing", label: "Doing" }, { key: "done", label: "Done" },
];
export const MAX_TITLE = 80;
const KEY = "team-board-tasks";
export function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(KEY);
    const data = raw ? JSON.parse(raw) : [];
    return Array.isArray(data) ? data : [];
  } catch { return []; }
}
export function saveTasks(tasks: Task[]): void {
  try { localStorage.setItem(KEY, JSON.stringify(tasks)); } catch { /* storage full/blocked */ }
}
