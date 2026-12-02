import { Link } from 'react-router'
import { useFavoritesStore } from '@/features/favorites/model/favoritesStore'
import { StateView } from '@/shared/ui/StateView'
import { TrackList } from '@/widgets/track-list/TrackList'
//Бере обране прямо зі стору (це client-owned, мережі немає).
//  Якщо порожньо, показує повідомлення й посилання на пошук.
export function FavoritesPage() {
  // Client-owned state: обране зберігається у Zustand (persist)
  const tracks = useFavoritesStore((state) => state.tracks)

  return (
    <>
      <section className="app__section">
        <h2 className="page-title">Обране ({tracks.length})</h2>
      </section>

      <section className="app__section">
        {tracks.length === 0 ? (
          <>
            <StateView variant="empty" message="У вас ще немає улюблених треків." />
            <p className="page-hint">
              <Link to="/search">Знайти музику</Link>
            </p>
          </>
        ) : (
          <TrackList tracks={tracks} />
        )}
      </section>
    </>
  )
}
