let tasks = [
  { id: 1, title: "Learn Express basics", completed: false },
  { id: 2, title: "Build first API endpoint", completed: false },
];

let nextId = 3;

function getAllTasks() {
  return tasks;
}

function getTaskById(id) {
  return tasks.find((task) => task.id === id);
}

function addTask(title) {
  const newTask = { id: nextId++, title, completed: false };
  tasks.push(newTask);
  return newTask;
}

module.exports = { getAllTasks, getTaskById, addTask };