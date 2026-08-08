import { z } from 'zod';

export const taskSchema = z.object({
  title: z.string().trim().min(1, 'Escribe un título.').max(200, 'Máximo 200 caracteres.'),
  priority: z.union([z.literal(0), z.literal(1), z.literal(2)]),
});
