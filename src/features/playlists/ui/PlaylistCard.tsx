import { Link } from 'react-router'
import type { Playlist } from '@/domain/music'
import { formatDate } from '@/shared/lib/format'
import './PlaylistCard.scss'

interface PlaylistCardProps {
  playlist: Playlist
  onDelete: (playlist: Playlist) => void
}
//картка плейлиста з посиланням на сторінку й кнопкою «Видалити»
export function PlaylistCard({ playlist, onDelete }: PlaylistCardProps) {
  return (
    <li className="playlist-card">
      <div className="playlist-card__body">
        <h3 className="playlist-card__title">
          <Link to={`/playlists/${playlist.id}`}>{playlist.name}</Link>
        </h3>
        {playlist.description && <p className="playlist-card__description">{playlist.description}</p>}
        <p className="playlist-card__meta">
          {playlist.tracks.length} тр. · створено {formatDate(playlist.createdAt)}
        </p>
      </div>
      <button
        type="button"
        className="button button--danger button--small"
        aria-label={`Видалити плейлист ${playlist.name}`}
        onClick={() => onDelete(playlist)}
      >
        Видалити
      </button>
    </li>
  )
}
