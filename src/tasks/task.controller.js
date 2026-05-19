export function createTaskController({ taskService }) {
  return {
    taskService,

    async create(request, reply) {
      const task = await this.taskService.createTask(request.body);
      return reply.status(201).send(task);
    },

    async list(request, reply) {
      const tasks = await this.taskService.getTasks(request.query);
      return reply.send(tasks);
    },

    async getOne(request, reply) {
      const task = await this.taskService.getTask(request.params.id);
      return reply.send(task);
    },

    async update(request, reply) {
      const task = await this.taskService.updateTask(request.params.id, request.body);
      return reply.send(task);
    },

    async delete(request, reply) {
      await this.taskService.deleteTask(request.params.id);
      return reply.status(204).send();
    },
  };
}
