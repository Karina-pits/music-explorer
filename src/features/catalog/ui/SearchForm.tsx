import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { searchSchema } from '../model/searchSchema'
import type { SearchFormData } from '../model/searchSchema'
import './SearchForm.scss'

interface SearchFormProps {
  initialQuery: string
  onSubmit: (query: string) => void
}
//форма пошуку на RHF + Zod. Відправка викликає
//  onSubmit(data.q), який записує запит в URL.
//  Помилка показується під полем з role="alert"

export function SearchForm({ initialQuery, onSubmit }: SearchFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SearchFormData>({
    resolver: zodResolver(searchSchema),
    defaultValues: { q: initialQuery },
  })

  return (
    <form className="search-form" role="search" onSubmit={handleSubmit((data) => onSubmit(data.q))} noValidate>
      <div className="search-form__row">
        <input
          type="search"
          className="search-form__input"
          placeholder="Назва треку або виконавець"
          aria-label="Пошук треків"
          aria-invalid={Boolean(errors.q)}
          aria-describedby={errors.q ? 'search-error' : undefined}
          {...register('q')}
        />
        <button type="submit" className="button button--primary">
          Шукати
        </button>
      </div>
      {errors.q && (
        <p id="search-error" className="search-form__error" role="alert">
          {errors.q.message}
        </p>
      )}
    </form>
  )
}
