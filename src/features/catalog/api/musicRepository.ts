import type { Album, Artist, Track } from '@/domain/music'
import { ApiError } from '@/shared/api/errors'
import { jsonp } from '@/shared/api/jsonp'
import type { ItunesResponse } from './itunesDto'
import { compact, toAlbum, toArtist, toTrack } from './mappers'
//єдине місце, яке знає API
type Params = Record<string, string | number>

interface SearchTracksParams {
  /** Текстовий запит; якщо порожній, шукаємо за жанром */
  query: string
  genre: string
  signal?: AbortSignal
}

function buildUrl(path: string, params: Params): string {
  const baseUrl = import.meta.env.VITE_ITUNES_API_URL || 'https://itunes.apple.com'
  const query = new URLSearchParams(Object.entries(params).map(([key, value]) => [key, String(value)]))
  return `${baseUrl.replace(/\/+$/, '')}${path}?${query.toString()}`
}

async function request(path: string, params: Params, signal?: AbortSignal) {
  const data = await jsonp<ItunesResponse>(buildUrl(path, params), signal)
  return data.results
}

/**
 * Єдине місце, яке знає endpoint-и iTunes та формат DTO.
 * Решта застосунку отримує вже готові domain-моделі (Track, Album, Artist).
 */
export const musicRepository = {
  /** Пошук треків: за текстом або (якщо текст порожній) за жанром */
  async searchTracks({ query, genre, signal }: SearchTracksParams): Promise<Track[]> {
    const isGenreSearch = query.trim() === ''
    const results = await request(
      '/search',
      isGenreSearch
        ? { term: genre, media: 'music', entity: 'song', attribute: 'genreIndex', limit: 200 }
        : { term: query.trim(), media: 'music', entity: 'song', limit: 200 },
      signal,
    )
    return compact(results.map(toTrack))
  },
//кидає ApiError(404), якщо трек не знайдено
  async getTrack(id: number, signal?: AbortSignal): Promise<Track> {
    const results = await request('/lookup', { id, entity: 'song' }, signal)
    const track = compact(results.map(toTrack)).find((item) => item.id === id)
    if (!track) throw new ApiError(404, 'Трек не знайдено')
    return track
  },

  /** Треки альбому в порядку треклисту */
  async getAlbumTracks(albumId: number, signal?: AbortSignal): Promise<Track[]> {
    const results = await request('/lookup', { id: albumId, entity: 'song', limit: 200 }, signal)
    return compact(results.map(toTrack)).sort((a, b) => (a.trackNumber ?? 0) - (b.trackNumber ?? 0))
  },

  /** Виконавець + його альбоми (одним lookup-запитом) */
  async getArtist(id: number, signal?: AbortSignal): Promise<{ artist: Artist; albums: Album[] }> {
    const results = await request('/lookup', { id, entity: 'album', limit: 200 }, signal)
    const artist = compact(results.map(toArtist))[0]
    if (!artist) throw new ApiError(404, 'Виконавця не знайдено')

    const albums = compact(results.map(toAlbum)).sort((a, b) =>
      (b.releaseDate ?? '').localeCompare(a.releaseDate ?? ''),
    )
    return { artist, albums }
  },

  async getArtistTracks(artistId: number, signal?: AbortSignal): Promise<Track[]> {
    const results = await request('/lookup', { id: artistId, entity: 'song', limit: 30 }, signal)
    return compact(results.map(toTrack))
  },
}
