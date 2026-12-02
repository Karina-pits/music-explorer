import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Playlist, PlaylistInput, Track } from '@/domain/music'
import { createId } from '@/shared/lib/id'

/** Доменна помилка операцій з плейлистами (дублікат назви, трек уже доданий тощо) */
export class PlaylistError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'PlaylistError'
  }
}
//Правила домену перевіряються до зміни стану: дублікат
//  назви, дублікат треку, плейлист не знайдено. Тому
//  невдала операція нічого не ламає
interface PlaylistsState {
  playlists: Playlist[]
  createPlaylist: (input: PlaylistInput) => Playlist
  updatePlaylist: (id: string, input: PlaylistInput) => void
  deletePlaylist: (id: string) => void
  addTrack: (playlistId: string, track: Track) => void
  removeTrack: (playlistId: string, trackId: number) => void
}

function assertUniqueName(playlists: Playlist[], name: string, ignoreId?: string) {
  const exists = playlists.some(
    (playlist) => playlist.id !== ignoreId && playlist.name.toLowerCase() === name.toLowerCase(),
  )
  if (exists) throw new PlaylistError('Плейлист із такою назвою вже існує')
}

function findPlaylist(playlists: Playlist[], id: string): Playlist {
  const playlist = playlists.find((item) => item.id === id)
  if (!playlist) throw new PlaylistError('Плейлист не знайдено')
  return playlist
}

/**
 * Client-owned сутність: плейлисти створює користувач, API музичного каталогу
 * їх не підтримує. Зберігаються в localStorage (persist).
 * Дії кидають PlaylistError ДО зміни state, тож невдала операція нічого не ламає.
 */
export const usePlaylistsStore = create<PlaylistsState>()(
  persist(
    (set, get) => ({
      playlists: [],

      createPlaylist: (input) => {
        assertUniqueName(get().playlists, input.name)
        const playlist: Playlist = {
          id: createId(),
          name: input.name,
          description: input.description,
          createdAt: new Date().toISOString(),
          tracks: [],
        }
        set((state) => ({ playlists: [playlist, ...state.playlists] }))
        return playlist
      },

      updatePlaylist: (id, input) => {
        findPlaylist(get().playlists, id)
        assertUniqueName(get().playlists, input.name, id)
        set((state) => ({
          playlists: state.playlists.map((playlist) =>
            playlist.id === id ? { ...playlist, name: input.name, description: input.description } : playlist,
          ),
        }))
      },

      deletePlaylist: (id) => {
        findPlaylist(get().playlists, id)
        set((state) => ({ playlists: state.playlists.filter((playlist) => playlist.id !== id) }))
      },

      addTrack: (playlistId, track) => {
        const playlist = findPlaylist(get().playlists, playlistId)
        if (playlist.tracks.some((item) => item.id === track.id)) {
          throw new PlaylistError('Цей трек уже є в плейлисті')
        }
        set((state) => ({
          playlists: state.playlists.map((item) =>
            item.id === playlistId ? { ...item, tracks: [...item.tracks, track] } : item,
          ),
        }))
      },

      removeTrack: (playlistId, trackId) => {
        findPlaylist(get().playlists, playlistId)
        set((state) => ({
          playlists: state.playlists.map((playlist) =>
            playlist.id === playlistId
              ? { ...playlist, tracks: playlist.tracks.filter((track) => track.id !== trackId) }
              : playlist,
          ),
        }))
      },
    }),
    { name: 'music-explorer:playlists', version: 1 },
  ),
)
