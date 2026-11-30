import { useState } from 'react';
import { COLUMNS, INITIAL_TASKS } from './data/initialTasks.js';
import Header from './components/Header.jsx';
import Board from './components/Board.jsx';
import TaskModal from './components/TaskModal.jsx';
import './App.css';

export default function App() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [darkMode, setDarkMode] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.description.toLowerCase().includes(search.toLowerCase());
    const matchesPriority =
      priorityFilter === 'All' || task.priority === priorityFilter;
    return matchesSearch && matchesPriority;
  });

  const handleAddTask = (newTask) => {
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleDeleteTask = (taskId) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  };

  const handleMoveTask = (taskId, targetColumnId) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: targetColumnId } : t))
    );
  };

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      <Header
        search={search}
        onSearchChange={setSearch}
        priorityFilter={priorityFilter}
        onPriorityFilterChange={setPriorityFilter}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        onOpenModal={() => setIsModalOpen(true)}
      />
      <Board
        columns={COLUMNS}
        tasks={filteredTasks}
        onDelete={handleDeleteTask}
        onMoveTask={handleMoveTask}
      />
      {isModalOpen && (
        <TaskModal
          onClose={() => setIsModalOpen(false)}
          onAdd={handleAddTask}
        />
      )}
    </div>
  );
}
