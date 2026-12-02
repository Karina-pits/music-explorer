import { z } from 'zod'

export const playlistSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Вкажіть назву плейлиста')
    .max(50, 'Назва має містити не більше 50 символів'),
  description: z.string().trim().max(200, 'Опис має містити не більше 200 символів'),
})

export type PlaylistFormData = z.infer<typeof playlistSchema>
