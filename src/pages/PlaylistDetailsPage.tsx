import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { usePlaylistMutations } from '@/features/playlists/api/usePlaylistMutations'
import { usePlaylistsStore } from '@/features/playlists/model/playlistsStore'
import type { PlaylistFormData } from '@/features/playlists/model/playlistSchema'
import { PlaylistFormDialog } from '@/features/playlists/ui/PlaylistFormDialog'
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog'
import { StateView } from '@/shared/ui/StateView'
import { TrackList } from '@/widgets/track-list/TrackList'
import './PlaylistDetailsPage.scss'
//Знаходить плейлист за :playlistId; якщо його немає, показує «Плейлист не знайдено»;
export function PlaylistDetailsPage() {
  // Route param: /playlists/:playlistId
  const { playlistId } = useParams()
  const navigate = useNavigate()

  const playlist = usePlaylistsStore((state) => state.playlists.find((item) => item.id === playlistId))
  const { updatePlaylist, deletePlaylist, removeTrack } = usePlaylistMutations()

  const [isEditOpen, setIsEditOpen] = useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)

  if (!playlist) {
    return (
      <>
        <StateView variant="empty" message="Плейлист не знайдено." />
        <p className="page-hint">
          <Link to="/playlists">← До моїх плейлистів</Link>
        </p>
      </>
    )
  }

  const handleEdit = async (data: PlaylistFormData) => {
    await updatePlaylist.mutateAsync({ id: playlist.id, input: data })
    setIsEditOpen(false)
  }

  const handleConfirmDelete = async () => {
    try {
      await deletePlaylist.mutateAsync(playlist.id)
      navigate('/playlists')
    } catch {
      // повідомлення про помилку показує onError мутації (Toast)
      setIsDeleteOpen(false)
    }
  }

  return (
    <>
      <header className="playlist-details__header">
        <div>
          <h2 className="playlist-details__title">{playlist.name}</h2>
          {playlist.description && <p className="playlist-details__description">{playlist.description}</p>}
          <p className="playlist-details__meta">{playlist.tracks.length} тр.</p>
        </div>
        <div className="playlist-details__actions">
          <Link to="/playlists" className="button button--secondary button--small">
            ← Усі плейлисти
          </Link>
          <button type="button" className="button button--primary button--small" onClick={() => setIsEditOpen(true)}>
            Редагувати
          </button>
          <button type="button" className="button button--danger button--small" onClick={() => setIsDeleteOpen(true)}>
            Видалити
          </button>
        </div>
      </header>

      <section className="app__section">
        {playlist.tracks.length === 0 ? (
          <>
            <StateView variant="empty" message="У плейлисті ще немає треків." />
            <p className="page-hint">
              <Link to="/search">Знайти музику й додати</Link>
            </p>
          </>
        ) : (
          <TrackList
            tracks={playlist.tracks}
            renderAction={(track) => (
              <button
                type="button"
                className="button button--danger button--small"
                disabled={removeTrack.isPending && removeTrack.variables?.trackId === track.id}
                aria-label={`Видалити «${track.title}» з плейлиста`}
                onClick={() => removeTrack.mutate({ playlistId: playlist.id, trackId: track.id })}
              >
                {removeTrack.isPending && removeTrack.variables?.trackId === track.id ? '...' : '✕'}
              </button>
            )}
          />
        )}
      </section>

      <PlaylistFormDialog
        open={isEditOpen}
        mode="edit"
        playlist={playlist}
        onClose={() => setIsEditOpen(false)}
        onSubmit={handleEdit}
      />

      <ConfirmDialog
        open={isDeleteOpen}
        title="Видалити плейлист?"
        message={`Плейлист «${playlist.name}» буде видалено разом зі списком треків.`}
        confirmLabel="Видалити"
        isPending={deletePlaylist.isPending}
        onConfirm={handleConfirmDelete}
        onCancel={() => setIsDeleteOpen(false)}
      />
    </>
  )
}
