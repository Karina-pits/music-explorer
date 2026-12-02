import { create } from 'zustand'
import type { Track } from '@/domain/music'

interface PlayerState {
  currentTrack: Track | null
  isPlaying: boolean
  play: (track: Track) => void
  toggle: () => void
  pause: () => void
  stop: () => void
}

/** UI state програвача превʼю: що грає зараз. Не зберігається між сесіями. */
export const usePlayerStore = create<PlayerState>()((set) => ({
  currentTrack: null,
  isPlaying: false,
  play: (track) => set({ currentTrack: track, isPlaying: true }),
  toggle: () => set((state) => ({ isPlaying: !state.isPlaying })),
  pause: () => set({ isPlaying: false }),
  stop: () => set({ currentTrack: null, isPlaying: false }),
}))
