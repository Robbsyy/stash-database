import { z } from 'zod';

export const loginSchema = z.object({
  username: z.string().trim()
    .transform((value) => value.normalize('NFC'))
    .pipe(z.string().min(1, 'Ievadiet lietotājvārdu').max(50)),
  password: z.string().min(1, 'Ievadiet paroli').max(200),
});
