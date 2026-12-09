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
const { validateTask, VALID_PRIORITIES } = require('../middleware/validateTask');

const router = express.Router();

let tasks = [];
let nextId = 1;

router.get('/', (req, res) => {
  res.json(tasks);
});

router.post('/', (req, res) => {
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

router.put('/:id', (req, res) => {
  const putId=Number(req.params.id);
  const task = tasks.find(task => task.id===putId);
  if(!task){
    return res.status(404).json({ error: 'No task is matching' });
  }
    const body = req.body || {};

  const error = validateTask(body, false);
  if (error) {
    return res.status(400).json({ error });
  }


  const { title, description, priority, completed } = body;
  if (title !== undefined) task.title = title.trim();
  if (description !== undefined) task.description = description.trim();
  if (priority !== undefined) task.priority = priority;
  if (completed !== undefined) task.completed = completed;

  res.json(task);
  });
  router.delete('/:id', (req, res) => {
   const deleteId=Number(req.params.id);
   const index= tasks.findIndex(task=>task.id===deleteId);
   if(index===-1){
    return res.status(404).json({ error: 'Task not found' });
   }
  tasks.splice(index, 1);
  res.status(204).send();
});
router.patch('/:id/toggle', (req, res) => {
  const patchId=Number(req.params.id);
  const task = tasks.find(task => task.id===patchId);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  task.completed = !task.completed;
  res.json(task);
});

module.exports = router;
