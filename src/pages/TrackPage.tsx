import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { useAlbumTracks, useTrack } from '@/features/catalog/api/queries'
import { FavoriteButton } from '@/features/favorites/ui/FavoriteButton'
import { AddToPlaylistDialog } from '@/features/playlists/ui/AddToPlaylistDialog'
import { PlayButton } from '@/features/player/ui/PlayButton'
import { getErrorMessage } from '@/shared/api/errors'
import { formatDuration, formatYear } from '@/shared/lib/format'
import { Artwork } from '@/shared/ui/Artwork'
import { StateView } from '@/shared/ui/StateView'
import { TrackList } from '@/widgets/track-list/TrackList'
import './TrackPage.scss'
//Файл розділений на зовнішню TrackPage (перевірка id) і 
// внутрішню TrackDetails з хуками, бо хуки не можна 
// викликати після раннього return
function TrackDetails({ id }: { id: number }) {
  const trackQuery = useTrack(id)

  // Dependent query: стартує лише після того, як з треку відомий albumId
  const albumQuery = useAlbumTracks(trackQuery.data?.albumId ?? null)

  const [isAddOpen, setIsAddOpen] = useState(false)

  if (trackQuery.isPending) return <StateView variant="loading" message="Loading..." />

  if (trackQuery.isError) {
    return (
      <>
        <StateView
          variant="error"
          message={`Помилка завантаження. ${getErrorMessage(trackQuery.error)}`}
          onRetry={() => void trackQuery.refetch()}
        />
        <p className="track-page__back">
          <Link to="/search">← До пошуку</Link>
        </p>
      </>
    )
  }

  const track = trackQuery.data

  return (
    <>
      <article className="track-page">
        <Artwork src={track.artworkUrl} alt={`Обкладинка альбому ${track.albumName}`} size="lg" />

        <div className="track-page__info">
          <h2 className="track-page__title">{track.title}</h2>
          <p className="track-page__artist">
            <Link to={`/artists/${track.artistId}`}>{track.artistName}</Link>
          </p>

          <dl className="track-page__list">
            <div className="track-page__row">
              <dt className="track-page__label">Альбом</dt>
              <dd className="track-page__value">{track.albumName}</dd>
            </div>
            <div className="track-page__row">
              <dt className="track-page__label">Жанр</dt>
              <dd className="track-page__value">{track.genre}</dd>
            </div>
            <div className="track-page__row">
              <dt className="track-page__label">Рік</dt>
              <dd className="track-page__value">{formatYear(track.releaseDate)}</dd>
            </div>
            <div className="track-page__row">
              <dt className="track-page__label">Тривалість</dt>
              <dd className="track-page__value">{formatDuration(track.durationMs)}</dd>
            </div>
          </dl>

          <div className="track-page__actions">
            <PlayButton track={track} />
            <FavoriteButton track={track} />
            <button type="button" className="button button--primary" onClick={() => setIsAddOpen(true)}>
              ＋ В плейлист
            </button>
            {track.storeUrl && (
              <a className="button button--secondary" href={track.storeUrl} target="_blank" rel="noreferrer">
                Apple Music ↗
              </a>
            )}
          </div>
        </div>
      </article>

      {track.albumId !== null && (
        <section className="app__section">
          <h3 className="track-page__section-title">Інші треки з альбому «{track.albumName}»</h3>

          {albumQuery.isPending && <StateView variant="loading" message="Loading..." />}
          {albumQuery.isError && (
            <StateView
              variant="error"
              message={`Не вдалося завантажити альбом. ${getErrorMessage(albumQuery.error)}`}
              onRetry={() => void albumQuery.refetch()}
            />
          )}
          {albumQuery.isSuccess && albumQuery.data.length === 0 && (
            <StateView variant="empty" message="Треків альбому не знайдено." />
          )}
          {albumQuery.isSuccess && albumQuery.data.length > 0 && <TrackList tracks={albumQuery.data} />}
        </section>
      )}

      <AddToPlaylistDialog track={isAddOpen ? track : null} onClose={() => setIsAddOpen(false)} />
    </>
  )
}

export function TrackPage() {
  // Route param: /tracks/:trackId
  const { trackId } = useParams()
  const id = Number(trackId)

  if (!Number.isInteger(id) || id <= 0) {
    return (
      <>
        <StateView variant="error" message="Некоректний ідентифікатор треку" />
        <p className="track-page__back">
          <Link to="/search">← До пошуку</Link>
        </p>
      </>
    )
  }

  return <TrackDetails key={id} id={id} />
}
