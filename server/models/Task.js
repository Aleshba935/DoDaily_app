let tasks = [];
let nextId = 1;

const Task = {
  getAll: () => tasks,

  create: (title) => {
    const task = { id: nextId++, title, completed: false };
    tasks.push(task);
    return task;
  },

  update: (id) => {
    const task = tasks.find(t => t.id === parseInt(id));
    if (!task) return null;
    task.completed = !task.completed;
    return task;
  },

  delete: (id) => {
    const index = tasks.findIndex(t => t.id === parseInt(id));
    if (index === -1) return false;
    tasks.splice(index, 1);
    return true;
  }
};

module.exports = Task;