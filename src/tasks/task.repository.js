export function createTaskRepository() {
  const tasks = new Map();
  let idCounter = 1;

  return {
    async findAll() {
      return Array.from(tasks.values());
    },

    async findById(id) {
      return tasks.get(id) || null;
    },

    async create(data) {
      const now = new Date().toISOString();
      const task = {
        id: String(idCounter++),
        title: data.title,
        description: data.description,
        status: 'todo',
        priority: data.priority || 'medium',
        createdAt: now,
        updatedAt: now,
      };

      tasks.set(task.id, task);
      return task;
    },

    async update(id, data) {
      const task = tasks.get(id);
      if (!task) {
        return null;
      }

      const updatedTask = {
        ...task,
        ...data,
        updatedAt: new Date().toISOString(),
      };

      tasks.set(id, updatedTask);
      return updatedTask;
    },

    async delete(id) {
      return tasks.delete(id);
    },
  };
}
