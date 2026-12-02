import { useMemo } from 'react'
import { useTrackSearch } from '@/features/catalog/api/queries'
import { filterByGenre, paginate, sortTracks } from '@/features/catalog/model/catalog'
import { DEFAULT_GENRE, PAGE_SIZE } from '@/features/catalog/model/constants'
import { useCatalogParams } from '@/features/catalog/model/useCatalogParams'
import { GenreFilter } from '@/features/catalog/ui/GenreFilter'
import { SearchForm } from '@/features/catalog/ui/SearchForm'
import { SortSelect } from '@/features/catalog/ui/SortSelect'
import { getErrorMessage } from '@/shared/api/errors'
import { Pagination } from '@/shared/ui/Pagination'
import { StateView } from '@/shared/ui/StateView'
import { TrackList } from '@/widgets/track-list/TrackList'
import './SearchPage.scss'

export function SearchPage() {
  // Параметри каталогу беруться з URL: ?q=&genre=&sort=&page=
  const { q, genre, sort, page, setQuery, setGenre, setSort, setPage } = useCatalogParams()

  // запит іде через TanStack Query
  const search = useTrackSearch(q, genre)

  // Derived state: фільтр, сортування й пагінація рахуються під час render
  const sorted = useMemo(() => {
    if (!search.data) return []
    const filtered = q ? filterByGenre(search.data, genre) : search.data
    return sortTracks(filtered, sort)
  }, [search.data, q, genre, sort])

  const paged = paginate(sorted, page, PAGE_SIZE)
  const heading = q ? `Результати для «${q}»` : `Рекомендовані: ${genre || DEFAULT_GENRE}`

  return (
    <>
      <section className="app__section">
        <SearchForm key={q} initialQuery={q} onSubmit={setQuery} />
      </section>

      <section className="app__section">
        <GenreFilter genre={genre} onChange={setGenre} />
      </section>

      <section className="app__section search-page__toolbar">
        <h2 className="search-page__heading">
          {heading}
          {search.isSuccess && <span className="search-page__count"> · {sorted.length} треків</span>}
        </h2>
        <SortSelect value={sort} onChange={setSort} />
      </section>

      <section className="app__section">
      
        {search.isPending && <StateView variant="loading" message="Loading..." />}

        {search.isError && (
          <StateView
            variant="error"
            message={`Помилка завантаження. ${getErrorMessage(search.error)}`}
            onRetry={() => void search.refetch()}
          />
        )}

        {search.isSuccess && sorted.length === 0 && (
          <StateView variant="empty" message="Нічого не знайдено. Спробуйте інший запит або жанр." />
        )}

        {search.isSuccess && sorted.length > 0 && (
          <div className={search.isPlaceholderData ? 'search-page__results search-page__results--stale' : 'search-page__results'}>
            <TrackList tracks={paged.items} />
          </div>
        )}
      </section>

      {search.isSuccess && (
        <section className="app__section">
          <Pagination page={paged.page} totalPages={paged.totalPages} onPageChange={setPage} />
        </section>
      )}
    </>
  )
}
