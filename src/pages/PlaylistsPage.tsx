import { useState } from 'react'
import type { Playlist } from '@/domain/music'
import { usePlaylistMutations } from '@/features/playlists/api/usePlaylistMutations'
import { usePlaylistsStore } from '@/features/playlists/model/playlistsStore'
import type { PlaylistFormData } from '@/features/playlists/model/playlistSchema'
import { PlaylistCard } from '@/features/playlists/ui/PlaylistCard'
import { PlaylistFormDialog } from '@/features/playlists/ui/PlaylistFormDialog'
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog'
import { StateView } from '@/shared/ui/StateView'
import './PlaylistsPage.scss'

export function PlaylistsPage() {
  const playlists = usePlaylistsStore((state) => state.playlists)
  const { createPlaylist, deletePlaylist } = usePlaylistMutations()
//Список плейлистів, кнопка «Новий плейлист»
//  (відкриває PlaylistFormDialog), видалення через 
// ConfirmDialog з pending-станом. Помилка видалення 
// показується Toast із onError мутації
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [playlistToDelete, setPlaylistToDelete] = useState<Playlist | null>(null)

  // Помилка кидається далі: форма покаже її і дозволить повторити спробу
  const handleCreate = async (data: PlaylistFormData) => {
    await createPlaylist.mutateAsync(data)
    setIsCreateOpen(false)
  }

  const handleConfirmDelete = async () => {
    if (!playlistToDelete) return
    try {
      await deletePlaylist.mutateAsync(playlistToDelete.id)
    } catch {
      // повідомлення про помилку показує onError мутації (Toast)
    } finally {
      setPlaylistToDelete(null)
    }
  }

  return (
    <>
      <section className="app__section playlists-page__toolbar">
        <h2 className="page-title">Мої плейлисти ({playlists.length})</h2>
        <button type="button" className="button button--primary" onClick={() => setIsCreateOpen(true)}>
          ＋ Новий плейлист
        </button>
      </section>

      <section className="app__section">
        {playlists.length === 0 ? (
          <StateView variant="empty" message="Плейлистів ще немає. Створіть перший!" />
        ) : (
          <ul className="playlists-page__list">
            {playlists.map((playlist) => (
              <PlaylistCard key={playlist.id} playlist={playlist} onDelete={setPlaylistToDelete} />
            ))}
          </ul>
        )}
      </section>

      <PlaylistFormDialog
        open={isCreateOpen}
        mode="create"
        onClose={() => setIsCreateOpen(false)}
        onSubmit={handleCreate}
      />

      <ConfirmDialog
        open={playlistToDelete !== null}
        title="Видалити плейлист?"
        message={`Плейлист «${playlistToDelete?.name ?? ''}» буде видалено разом зі списком треків.`}
        confirmLabel="Видалити"
        isPending={deletePlaylist.isPending}
        onConfirm={handleConfirmDelete}
        onCancel={() => setPlaylistToDelete(null)}
      />
    </>
  )
}
