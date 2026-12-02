import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { Track } from '@/domain/music'
import { usePrefetchMusic } from '@/features/catalog/api/queries'
import { FavoriteButton } from '@/features/favorites/ui/FavoriteButton'
import { PlayButton } from '@/features/player/ui/PlayButton'
import { formatDuration, formatYear } from '@/shared/lib/format'
import { Artwork } from '@/shared/ui/Artwork'
import './TrackCard.scss'

interface TrackCardProps {
  track: Track
  onAddToPlaylist: (track: Track) => void
  /** Додаткова дія контексту (наприклад, «Видалити з плейлиста») */
  action?: ReactNode
}

/** Повторно використовувана картка треку: обкладинка, інформація та дії */
export function TrackCard({ track, onAddToPlaylist, action }: TrackCardProps) {
  const { prefetchArtist, prefetchAlbum } = usePrefetchMusic()

  return (
    <li className="track-card">
      <Artwork src={track.artworkUrl} alt={`Обкладинка альбому ${track.albumName}`} size="md" />

      <div className="track-card__body">
        <h3 className="track-card__title">
          <Link
            to={`/tracks/${track.id}`}
            onMouseEnter={() => prefetchAlbum(track.albumId)}
            onFocus={() => prefetchAlbum(track.albumId)}
          >
            {track.title}
          </Link>
          {track.explicit && (
            <span className="track-card__explicit" title="Explicit">
              E
            </span>
          )}
        </h3>
        <p className="track-card__meta">
          {/* prefetch: дані виконавця підвантажуються при наведенні */}
          <Link
            to={`/artists/${track.artistId}`}
            onMouseEnter={() => prefetchArtist(track.artistId)}
            onFocus={() => prefetchArtist(track.artistId)}
          >
            {track.artistName}
          </Link>{' '}
          · {track.albumName}
        </p>
        <p className="track-card__tags">
          <span className="track-card__tag">{track.genre}</span>
          <span className="track-card__tag">{formatYear(track.releaseDate)}</span>
          <span className="track-card__tag">{formatDuration(track.durationMs)}</span>
        </p>
      </div>

      <div className="track-card__actions">
        <PlayButton track={track} />
        <FavoriteButton track={track} />
        <button
          type="button"
          className="track-card__add"
          aria-label={`Додати «${track.title}» в плейлист`}
          title="Додати в плейлист"
          onClick={() => onAddToPlaylist(track)}
        >
          ＋
        </button>
        {action}
      </div>
    </li>
  )
}
