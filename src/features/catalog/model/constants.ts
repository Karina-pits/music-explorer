export const PAGE_SIZE = 12

/** Жанр за замовчуванням для стартового екрана, коли немає ні запиту, ні вибраного жанру */
export const DEFAULT_GENRE = 'Pop'

export const GENRES = [
  'Pop',
  'Rock',
  'Hip-Hop/Rap',
  'Alternative',
  'Electronic',
  'Dance',
  'R&B/Soul',
  'Country',
  'Jazz',
  'Classical',
  'Metal',
  'Reggae',
] as const

export type SortKey = 'relevance' | 'title' | 'artist' | 'newest' | 'longest'

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'relevance', label: 'За релевантністю' },
  { value: 'title', label: 'За назвою (А–Я)' },
  { value: 'artist', label: 'За виконавцем (А–Я)' },
  { value: 'newest', label: 'Спочатку нові' },
  { value: 'longest', label: 'Спочатку найдовші' },
]
