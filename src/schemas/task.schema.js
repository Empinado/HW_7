import { z } from 'zod';

const statusSchema = z.enum(['todo', 'in_progress', 'done'], {
  error: 'status: todo | in_progress | done',
});

const prioritySchema = z.enum(['low', 'medium', 'high'], {
  error: 'priority: low | medium | high',
});

const baseTaskSchema = z.object({
  title: z.string({ error: 'title: 1-200 символов обязательно' }).min(1, 'title: 1-200 символов обязательно').max(200, 'title: 1-200 символов обязательно'),
  description: z.string({ error: 'description: максимум 1000 символов' }).max(1000, 'description: максимум 1000 символов').optional(),
  status: statusSchema.default('todo'),
  priority: prioritySchema.default('medium'),
});

export const createTaskSchema = baseTaskSchema.omit({ status: true });

export const updateTaskSchema = baseTaskSchema.partial();

export const taskParamsSchema = z.object({
  id: z.string().regex(/^\d+$/, 'ID должен быть числом'),
});

export const taskQuerySchema = z.object({
  status: statusSchema.optional(),
  priority: prioritySchema.optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});
