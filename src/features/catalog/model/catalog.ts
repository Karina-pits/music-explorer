import type { Track } from '@/domain/music'
import type { SortKey } from './constants'

/** Клієнтський фільтр за жанром (iTunes не вміє поєднувати текстовий пошук і жанр) */
export function filterByGenre(tracks: Track[], genre: string): Track[] {
  if (!genre) return tracks
  const wanted = genre.toLowerCase()
  return tracks.filter((track) => track.genre.toLowerCase() === wanted)
}

/** Сортування без мутації вихідного масиву */
export function sortTracks(tracks: Track[], sort: SortKey): Track[] {
  const copy = [...tracks]
  switch (sort) {
    case 'title':
      return copy.sort((a, b) => a.title.localeCompare(b.title))
    case 'artist':
      return copy.sort((a, b) => a.artistName.localeCompare(b.artistName))
    case 'newest':
      return copy.sort((a, b) => (b.releaseDate ?? '').localeCompare(a.releaseDate ?? ''))
    case 'longest':
      return copy.sort((a, b) => (b.durationMs ?? 0) - (a.durationMs ?? 0))
    default:
      return copy
  }
}

/** Клієнтська пагінація: iTunes не підтримує offset, тому розбиваємо отриманий набір */
export function paginate<T>(items: T[], page: number, pageSize: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize))
  const currentPage = Math.min(Math.max(page, 1), totalPages)
  const start = (currentPage - 1) * pageSize
  return { items: items.slice(start, start + pageSize), page: currentPage, totalPages }
}
