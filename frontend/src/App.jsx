import { useState, useEffect } from 'react';
import TaskList from './components/TaskList';
import './styles/App.css';
import TaskForm from './components/TaskForm';
import { getTasks, toggleTask, deleteTask } from './services/api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getTasks()
      .then(data => setTasks(data))
      .catch(() => setError('Could not load tasks. Is the server running?'))
      .finally(() => setLoading(false));
  }, []);
  function handleAdd(newTask) {
  setTasks([...tasks, newTask]);
}
function handleToggle(id) {
  toggleTask(id)
    .then(updatedTask => {
      setTasks(tasks.map(task => (task.id === id ? updatedTask : task)));
    })
    .catch(() => alert('Could not update task'));
}

function handleDelete(id) {
  if (!window.confirm('Are you sure you want to delete this task?')) {
    return;
  }

  deleteTask(id)
    .then(() => {
      setTasks(tasks.filter(task => task.id !== id));
    })
    .catch(() => alert('Could not delete task'));
}

  if (loading) {
    return <p>Loading tasks...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
  <div>
  <h1>Task Manager</h1>
  <TaskForm onAdd={handleAdd} />
  <TaskList tasks={tasks} onToggle={handleToggle} onDelete={handleDelete} />
  </div>
  );
}

export default App;