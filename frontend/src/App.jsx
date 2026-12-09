import { useState, useEffect } from 'react';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:4000/api/tasks')
      .then(response => {
        if (!response.ok) {
          throw new Error('Server returned an error');
        }
        return response.json();
      })
      .then(data => setTasks(data))
      .catch(() => setError('Could not load tasks. Is the server running?'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p>Loading tasks...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
  <div>
  <h1>Task Manager</h1>
  <TaskList tasks={tasks} />
</div>
  );
}

export default App;