const Task = require('../models/Task');

// GET all tasks
async function listTasks(req, res) {
  try {
    const tasks = await Task.find();
    res.status(200).json({ success: true, count: tasks.length, data: tasks });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch tasks' });
  }
}

// GET single task by id
async function getTask(req, res) {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: `No task found with id ${req.params.id}` });
    }
    res.status(200).json({ success: true, data: task });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Invalid task id' });
  }
}

// POST create a new task
async function createTask(req, res) {
  try {
    const newTask = await Task.create(req.body);
    res.status(201).json({ success: true, data: newTask });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}

// PUT update an existing task
async function updateTask(req, res) {
  try {
    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, {
  returnDocument: 'after',
  runValidators: true,
});
    if (!updatedTask) {
      return res.status(404).json({ success: false, message: `No task found with id ${req.params.id}` });
    }
    res.status(200).json({ success: true, data: updatedTask });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}

// DELETE a task
async function deleteTask(req, res) {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);
    if (!deletedTask) {
      return res.status(404).json({ success: false, message: `No task found with id ${req.params.id}` });
    }
    res.status(200).json({ success: true, data: deletedTask });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Invalid task id' });
  }
}

module.exports = { listTasks, getTask, createTask, updateTask, deleteTask };