const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

router.get('/', (req, res) => {
  res.json(Task.getAll());
});

router.post('/', (req, res) => {
  const { title } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }
  res.status(201).json(Task.create(title.trim()));
});

router.patch('/:id', (req, res) => {
  const task = Task.update(req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
});

router.delete('/:id', (req, res) => {
  const deleted = Task.delete(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Task not found' });
  res.json({ message: 'Deleted successfully' });
});

module.exports = router;