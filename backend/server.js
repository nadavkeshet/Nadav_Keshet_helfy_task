//Task Model:

//{
//id: number,
//title: string,
//description: string,
//completed: boolean,
//createdAt: Date,
//priority: 'low' | 'medium' | 'high'
//}

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 4000;
const VALID_PRIORITIES = ['low', 'medium', 'high'];

app.use(cors());
app.use(express.json());

let tasks = [];
let nextId = 1;

app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

app.post('/api/tasks', (req, res) => {
  const { title, description, priority } = req.body;

  if (!title || typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }
  if (typeof description !== 'string') {
    return res.status(400).json({ error: 'Description must be a string' });
  }
  if (!VALID_PRIORITIES.includes(priority)) {
    return res.status(400).json({ error: 'Priority must be low, medium or high' });
  }

  const newTask = {
    id: nextId++,
    title: title.trim(),
    description: description.trim(),
    completed: false,
    createdAt: new Date(),
    priority,
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.listen(PORT, () => {
  console.log('Server running on http://localhost:' + PORT);
});