import { z } from 'zod'

export const searchSchema = z.object({
  q: z.string().trim().max(100, 'Запит має містити не більше 100 символів'),
})

export type SearchFormData = z.infer<typeof searchSchema>
