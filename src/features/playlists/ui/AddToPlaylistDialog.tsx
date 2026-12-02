import { Link } from 'react-router'
import type { Track } from '@/domain/music'
import { getErrorMessage } from '@/shared/api/errors'
import { Dialog } from '@/shared/ui/Dialog'
import { usePlaylistMutations } from '../api/usePlaylistMutations'
import { usePlaylistsStore } from '../model/playlistsStore'
import './AddToPlaylistDialog.scss'
//список плейлистів з кнопкою «Додати» для вибраного треку.
//  Якщо трек уже в плейлисті, кнопка «Додано».
//  Для pending: «Додаємо...». При помилці показується
//  повідомлення й кнопка «Спробувати ще»:
interface AddToPlaylistDialogProps {
  track: Track | null
  onClose: () => void
}

export function AddToPlaylistDialog({ track, onClose }: AddToPlaylistDialogProps) {
  const playlists = usePlaylistsStore((state) => state.playlists)
  const { addTrack } = usePlaylistMutations()

  const handleClose = () => {
    addTrack.reset()
    onClose()
  }

  return (
    <Dialog open={track !== null} title="Додати в плейлист" onClose={handleClose}>
      {track && (
        <div className="add-to-playlist">
          <p className="add-to-playlist__track">
            «{track.title}» — {track.artistName}
          </p>

          {playlists.length === 0 ? (
            <p className="add-to-playlist__empty">
              У вас ще немає плейлистів. <Link to="/playlists">Створити плейлист</Link>
            </p>
          ) : (
            <ul className="add-to-playlist__list">
              {playlists.map((playlist) => {
                const isAdded = playlist.tracks.some((item) => item.id === track.id)
                const isPending = addTrack.isPending && addTrack.variables?.playlistId === playlist.id

                return (
                  <li key={playlist.id} className="add-to-playlist__item">
                    <div>
                      <p className="add-to-playlist__name">{playlist.name}</p>
                      <p className="add-to-playlist__count">{playlist.tracks.length} тр.</p>
                    </div>
                    <button
                      type="button"
                      className="button button--secondary button--small"
                      disabled={isAdded || addTrack.isPending}
                      onClick={() => addTrack.mutate({ playlistId: playlist.id, track })}
                    >
                      {isAdded ? 'Додано ' : isPending ? 'Додаємо...' : 'Додати'}
                    </button>
                  </li>
                )
              })}
            </ul>
          )}

          {addTrack.isError && (
            <div className="add-to-playlist__error" role="alert">
              <span>{getErrorMessage(addTrack.error)}</span>
              <button
                type="button"
                className="button button--primary button--small"
                onClick={() => addTrack.variables && addTrack.mutate(addTrack.variables)}
              >
                Спробувати ще
              </button>
            </div>
          )}

          <div className="add-to-playlist__actions">
            <button type="button" className="button button--secondary" onClick={handleClose}>
              Закрити
            </button>
          </div>
        </div>
      )}
    </Dialog>
  )
}
