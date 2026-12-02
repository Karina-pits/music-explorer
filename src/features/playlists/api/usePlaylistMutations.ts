import { useMutation } from '@tanstack/react-query'
import type { PlaylistInput, Track } from '@/domain/music'
import { useToastStore } from '@/features/toasts/model/toastStore'
import { getErrorMessage } from '@/shared/api/errors'
import { delay } from '@/shared/lib/delay'
import { usePlaylistsStore } from '../model/playlistsStore'

/**
 * Музичне API не підтримує запис, тому CRUD плейлистів: client-owned.
 * Операції обгорнуто в useMutation, щоб мати єдиний механізм pending / error / retry.
 * Затримка імітує мережевий запит і потрібна лише для демонстрації pending state.
 */
export const PLAYLIST_LATENCY_MS = 350

const actions = () => usePlaylistsStore.getState()

export function usePlaylistMutations() {
  const notify = useToastStore((state) => state.notify)

  const createPlaylist = useMutation({
    mutationFn: async (input: PlaylistInput) => {
      await delay(PLAYLIST_LATENCY_MS)
      return actions().createPlaylist(input)
    },
    onSuccess: (playlist) => notify(`Плейлист «${playlist.name}» створено`, 'success'),
  })

  const updatePlaylist = useMutation({
    mutationFn: async ({ id, input }: { id: string; input: PlaylistInput }) => {
      await delay(PLAYLIST_LATENCY_MS)
      actions().updatePlaylist(id, input)
    },
    onSuccess: () => notify('Плейлист оновлено', 'success'),
  })

  const deletePlaylist = useMutation({
    mutationFn: async (id: string) => {
      await delay(PLAYLIST_LATENCY_MS)
      actions().deletePlaylist(id)
    },
    onSuccess: () => notify('Плейлист видалено', 'success'),
    onError: (error) => notify(`Не вдалося видалити: ${getErrorMessage(error)}`, 'error'),
  })

  const addTrack = useMutation({
    mutationFn: async ({ playlistId, track }: { playlistId: string; track: Track }) => {
      await delay(PLAYLIST_LATENCY_MS)
      actions().addTrack(playlistId, track)
    },
    onSuccess: (_data, { track }) => notify(`«${track.title}» додано в плейлист`, 'success'),
  })

  const removeTrack = useMutation({
    mutationFn: async ({ playlistId, trackId }: { playlistId: string; trackId: number }) => {
      await delay(PLAYLIST_LATENCY_MS)
      actions().removeTrack(playlistId, trackId)
    },
    onSuccess: () => notify('Трек видалено з плейлиста', 'success'),
    onError: (error) => notify(`Не вдалося видалити трек: ${getErrorMessage(error)}`, 'error'),
  })

  return { createPlaylist, updatePlaylist, deletePlaylist, addTrack, removeTrack }
}
