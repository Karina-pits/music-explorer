import { Link } from 'react-router'
import './NotFoundPage.scss'
//Сторінка 404 з кнопкою «До пошуку музики».
export function NotFoundPage() {
  return (
    <section className="not-found-page">
      <p className="not-found-page__code">404</p>
      <h2 className="not-found-page__title">Сторінку не знайдено</h2>
      <p className="not-found-page__text">Такої адреси в застосунку немає.</p>
      <Link to="/search" className="button button--primary">
        До пошуку музики
      </Link>
    </section>
  )
}
