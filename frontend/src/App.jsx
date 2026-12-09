import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch('http://localhost:4000/api/tasks')
      .then(response => response.json())
      .then(data => setTasks(data));
  }, []);

  return (
    <div>
      <h1>Task Manager</h1>
      {tasks.map(task => (
        <p key={task.id}>{task.title}</p>
      ))}
    </div>
  );
}

export default App;