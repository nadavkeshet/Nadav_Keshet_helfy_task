import { useState } from 'react';
import { createTask } from '../services/api';

function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [error, setError] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) {
      setError('Title is required');
      return;
    }

    createTask({ title, description, priority })
      .then(newTask => {
        onAdd(newTask);
        setTitle('');
        setDescription('');
        setPriority('medium');
        setError(null);
      })
      .catch(() => setError('Could not create task'));
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />
      <select value={priority} onChange={e => setPriority(e.target.value)}>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button type="submit">Add Task</button>
      {error && <p>{error}</p>}
    </form>
  );
}

export default TaskForm;