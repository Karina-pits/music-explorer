import { keepPreviousData, useQuery, useQueryClient } from '@tanstack/react-query'
import { DEFAULT_GENRE } from '../model/constants'
import { musicKeys } from './queryKeys'
import { musicRepository } from './musicRepository'

/** Server state: пошук треків. Параметри кешу нормалізуються, щоб не робити зайвих запитів. */
export function useTrackSearch(query: string, genre: string) {
  // Для текстового пошуку жанр не впливає на запит (фільтрується на клієнті)
  const serverGenre = query.trim() ? '' : genre || DEFAULT_GENRE

  return useQuery({
    queryKey: musicKeys.search(query.trim(), serverGenre),
    queryFn: ({ signal }) => musicRepository.searchTracks({ query, genre: serverGenre, signal }),
    // під час зміни параметрів лишаємо попередній список, поки вантажиться новий
    placeholderData: keepPreviousData,
  })
}

export function useTrack(id: number) {
  return useQuery({
    queryKey: musicKeys.track(id),
    queryFn: ({ signal }) => musicRepository.getTrack(id, signal),
  })
}

/** Dependent query: запит альбому стартує лише коли відомий albumId (після завантаження треку) */
export function useAlbumTracks(albumId: number | null) {
  return useQuery({
    queryKey: musicKeys.albumTracks(albumId ?? 0),
    queryFn: ({ signal }) => musicRepository.getAlbumTracks(albumId as number, signal),
    enabled: albumId !== null,
  })
}

export function useArtist(id: number) {
  return useQuery({
    queryKey: musicKeys.artist(id),
    queryFn: ({ signal }) => musicRepository.getArtist(id, signal),
  })
}

export function useArtistTracks(id: number) {
  return useQuery({
    queryKey: musicKeys.artistTracks(id),
    queryFn: ({ signal }) => musicRepository.getArtistTracks(id, signal),
  })
}

/** Prefetch: підвантажуємо дані при наведенні на посилання, щоб сторінка відкрилась миттєво */
export function usePrefetchMusic() {
  const queryClient = useQueryClient()

  return {
    prefetchArtist: (artistId: number) =>
      queryClient.prefetchQuery({
        queryKey: musicKeys.artist(artistId),
        queryFn: ({ signal }) => musicRepository.getArtist(artistId, signal),
      }),
    prefetchAlbum: (albumId: number | null) => {
      if (albumId === null) return
      return queryClient.prefetchQuery({
        queryKey: musicKeys.albumTracks(albumId),
        queryFn: ({ signal }) => musicRepository.getAlbumTracks(albumId, signal),
      })
    },
  }
}
