/** Фабрика ключів кешу TanStack Query: єдине місце, де вони формуються */
export const musicKeys = {
  all: ['music'] as const,
  search: (query: string, genre: string) => [...musicKeys.all, 'search', { query, genre }] as const,
  track: (id: number) => [...musicKeys.all, 'track', id] as const,
  albumTracks: (albumId: number) => [...musicKeys.all, 'album-tracks', albumId] as const,
  artist: (id: number) => [...musicKeys.all, 'artist', id] as const,
  artistTracks: (id: number) => [...musicKeys.all, 'artist-tracks', id] as const,
}
