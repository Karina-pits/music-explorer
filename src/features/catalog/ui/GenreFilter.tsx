import { GENRES } from '../model/constants'
import './GenreFilter.scss'

interface GenreFilterProps {
  genre: string
  onChange: (genre: string) => void
}
//кнопки-«чіпи» жанрів з aria-pressed
export function GenreFilter({ genre, onChange }: GenreFilterProps) {
  return (
    <div className="genre-filter" role="group" aria-label="Жанри">
      <button
        type="button"
        className={`genre-filter__chip${genre === '' ? ' genre-filter__chip--active' : ''}`}
        aria-pressed={genre === ''}
        onClick={() => onChange('')}
      >
        Усі
      </button>
      {GENRES.map((item) => (
        <button
          key={item}
          type="button"
          className={`genre-filter__chip${genre === item ? ' genre-filter__chip--active' : ''}`}
          aria-pressed={genre === item}
          onClick={() => onChange(item)}
        >
          {item}
        </button>
      ))}
    </div>
  )
}
