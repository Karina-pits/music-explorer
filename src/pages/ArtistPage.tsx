import { Link, useParams } from 'react-router'
import { useArtist, useArtistTracks } from '@/features/catalog/api/queries'
import { AlbumCard } from '@/features/catalog/ui/AlbumCard'
import { getErrorMessage } from '@/shared/api/errors'
import { StateView } from '@/shared/ui/StateView'
import { TrackList } from '@/widgets/track-list/TrackList'
import './ArtistPage.scss'

function ArtistDetails({ id }: { id: number }) {
  // Дві різні server-side вибірки одного виконавця: його профіль з альбомами та треки
  const artistQuery = useArtist(id)//Показує виконавця
  const tracksQuery = useArtistTracks(id)//сітку альбомів

  if (artistQuery.isPending) return <StateView variant="loading" message="Loading..." />

  if (artistQuery.isError) {
    return (
      <>
        <StateView
          variant="error"
          message={`Помилка завантаження. ${getErrorMessage(artistQuery.error)}`}
          onRetry={() => void artistQuery.refetch()}
        />
        <p className="artist-page__back">
          <Link to="/search">← До пошуку</Link>
        </p>
      </>
    )
  }

  const { artist, albums } = artistQuery.data

  return (
    <>
      <header className="artist-page__header">
        <h2 className="artist-page__name">{artist.name}</h2>
        <p className="artist-page__meta">
          {artist.genre ?? 'Жанр невідомий'}
          {artist.storeUrl && (
            <>
              {' · '}
              <a href={artist.storeUrl} target="_blank" rel="noreferrer">
                Apple Music ↗
              </a>
            </>
          )}
        </p>
      </header>

      <section className="app__section">
        <h3 className="artist-page__section-title">Популярні треки</h3>
        {tracksQuery.isPending && <StateView variant="loading" message="Loading..." />}
        {tracksQuery.isError && (
          <StateView
            variant="error"
            message={`Не вдалося завантажити треки. ${getErrorMessage(tracksQuery.error)}`}
            onRetry={() => void tracksQuery.refetch()}
          />
        )}
        {tracksQuery.isSuccess && tracksQuery.data.length === 0 && (
          <StateView variant="empty" message="Треків не знайдено." />
        )}
        {tracksQuery.isSuccess && tracksQuery.data.length > 0 && <TrackList tracks={tracksQuery.data} />}
      </section>

      <section className="app__section">
        <h3 className="artist-page__section-title">Альбоми ({albums.length})</h3>
        {albums.length === 0 ? (
          <StateView variant="empty" message="Альбомів не знайдено." />
        ) : (
          <ul className="artist-page__albums">
            {albums.map((album) => (
              <AlbumCard key={album.id} album={album} />
            ))}
          </ul>
        )}
      </section>
    </>
  )
}

export function ArtistPage() {
  // Route param: /artists/:artistId
  const { artistId } = useParams()
  const id = Number(artistId)

  if (!Number.isInteger(id) || id <= 0) {
    return (
      <>
        <StateView variant="error" message="Некоректний ідентифікатор виконавця" />
        <p className="artist-page__back">
          <Link to="/search">← До пошуку</Link>
        </p>
      </>
    )
  }

  return <ArtistDetails key={id} id={id} />
}
