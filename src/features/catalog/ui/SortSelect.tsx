import { SORT_OPTIONS } from '../model/constants'
import type { SortKey } from '../model/constants'
import './SortSelect.scss'

interface SortSelectProps {
  value: SortKey
  onChange: (value: SortKey) => void
}
//випадаючий список сортування
export function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <label className="sort-select">
      <span className="sort-select__label">Сортування</span>
      <select
        className="sort-select__control"
        value={value}
        onChange={(event) => onChange(event.target.value as SortKey)}
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
