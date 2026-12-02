import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Track } from '@/domain/music'

interface FavoritesState {
  /** Зберігаємо знімки треків, щоб сторінка «Обране» працювала без повторних запитів до API */
  tracks: Track[]
  toggle: (track: Track) => void
  remove: (trackId: number) => void
}

/** Client-owned state: обране належить користувачу, а не серверу, і зберігається в localStorage */
export const useFavoritesStore = create<FavoritesState>()(
  //Обгортка persist сама записує стан у localStorage під ключем music-explorer:favorites і читає його при запуску;
  persist(
    (set) => ({
      tracks: [],

      toggle: (track) =>
        set((state) =>
          state.tracks.some((item) => item.id === track.id)
            ? { tracks: state.tracks.filter((item) => item.id !== track.id) }
            : { tracks: [track, ...state.tracks] },
        ),

      remove: (trackId) => set((state) => ({ tracks: state.tracks.filter((item) => item.id !== trackId) })),
    }),
    { name: 'music-explorer:favorites', version: 1 },
  ),
)
//повертає boolean, тому компонент перемальовується, лише коли змінюється саме цей трек
export function useIsFavorite(trackId: number): boolean {
  return useFavoritesStore((state) => state.tracks.some((track) => track.id === trackId))
}
