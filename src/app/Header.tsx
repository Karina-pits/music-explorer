import { NavLink } from 'react-router'
import { useFavoritesStore } from '@/features/favorites/model/favoritesStore'
import { usePlaylistsStore } from '@/features/playlists/model/playlistsStore'
import { ThemeToggle } from '@/features/theme/ui/ThemeToggle'
import './Header.scss'

function getLinkClassName({ isActive }: { isActive: boolean }): string {
  return `header__link${isActive ? ' header__link--active' : ''}`
}
//Навігація через NavLink (Пошук, Обране, Плейлисти).
//  NavLink сам знає, чи він активний, і підсвічує поточний 
// розділ. Біля «Обране» та «Плейлисти» є лічильники зі
//  сторів. Праворуч кнопка теми.
export function Header() {
  const favoritesCount = useFavoritesStore((state) => state.tracks.length)
  const playlistsCount = usePlaylistsStore((state) => state.playlists.length)

  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__brand">
          <h1 className="header__title">♪ Music Explorer</h1>
          <p className="header__subtitle">Каталог треків, обране та власні плейлисти</p>
        </div>

        <nav className="header__nav" aria-label="Основна навігація">
          <NavLink to="/search" className={getLinkClassName}>
            Пошук
          </NavLink>
          <NavLink to="/favorites" className={getLinkClassName}>
            Обране
            {favoritesCount > 0 && <span className="header__badge">{favoritesCount}</span>}
          </NavLink>
          <NavLink to="/playlists" className={getLinkClassName}>
            Плейлисти
            {playlistsCount > 0 && <span className="header__badge">{playlistsCount}</span>}
          </NavLink>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
