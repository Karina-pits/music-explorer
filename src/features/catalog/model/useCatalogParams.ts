import { useSearchParams } from 'react-router'
import { GENRES, SORT_OPTIONS } from './constants'
import type { SortKey } from './constants'

function parseGenre(value: string | null): string {
  return GENRES.find((genre) => genre === value) ?? ''
}

function parseSort(value: string | null): SortKey {
  return SORT_OPTIONS.find((option) => option.value === value)?.value ?? 'relevance'
}

function parsePage(value: string | null): number {
  const page = Number(value)
  return Number.isInteger(page) && page >= 1 ? page : 1
}

/**
 * Пошуковий запит, жанр, сортування й сторінка живуть В URL
 * (?q=queen&genre=Rock&sort=newest&page=2): URL є єдиним джерелом правди для цих параметрів.
 */
export function useCatalogParams() {
  const [searchParams, setSearchParams] = useSearchParams()
//Читає чотири параметри з адреси
  const q = (searchParams.get('q') ?? '').trim()
  const genre = parseGenre(searchParams.get('genre'))
  const sort = parseSort(searchParams.get('sort'))
  const page = parsePage(searchParams.get('page'))
//змінює параметри в URL
  function update(changes: Record<string, string>, defaults: Record<string, string>) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      for (const [key, value] of Object.entries(changes)) {
        if (value === defaults[key]) next.delete(key)
        else next.set(key, value)
      }
      return next
    })
  }

  return {
    q,
    genre,
    sort,
    page,
    // зміна запиту, жанру чи сортування повертає на першу сторінку
    setQuery: (value: string) => update({ q: value, page: '1' }, { q: '', page: '1' }),
    setGenre: (value: string) => update({ genre: value, page: '1' }, { genre: '', page: '1' }),
    setSort: (value: SortKey) => update({ sort: value, page: '1' }, { sort: 'relevance', page: '1' }),
    setPage: (value: number) => update({ page: String(value) }, { page: '1' }),
  }
}
