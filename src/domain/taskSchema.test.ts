import { taskSchema } from './taskSchema';

describe('task schema', () => {
  it('requires a title no longer than 200 characters', () => {
    expect(taskSchema.safeParse({ title: '', priority: 1 }).success).toBe(false);
    expect(taskSchema.safeParse({ title: 'a'.repeat(201), priority: 1 }).success).toBe(false);
    expect(taskSchema.safeParse({ title: 'Leer 20 minutos', priority: 1 }).success).toBe(true);
  });
});
