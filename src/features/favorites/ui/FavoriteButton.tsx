import type { Track } from '@/domain/music'
import { useToastStore } from '@/features/toasts/model/toastStore'
import { useFavoritesStore, useIsFavorite } from '../model/favoritesStore'
import './FavoriteButton.scss'
//Кнопка  із aria-pressed і aria-label.
//  При натисканні викликає toggle(track) та показує
//  Toast «Додано в обране» чи «Видалено з обраного».
export function FavoriteButton({ track }: { track: Track }) {
  const isFavorite = useIsFavorite(track.id)
  const toggle = useFavoritesStore((state) => state.toggle)
  const notify = useToastStore((state) => state.notify)

  const handleClick = () => {
    toggle(track)
    notify(isFavorite ? 'Видалено з обраного' : 'Додано в обране', 'success')
  }

  return (
    <button
      type="button"
      className={`favorite-button${isFavorite ? ' favorite-button--active' : ''}`}
      aria-pressed={isFavorite}
      aria-label={isFavorite ? `Прибрати «${track.title}» з обраного` : `Додати «${track.title}» в обране`}
      title={isFavorite ? 'Прибрати з обраного' : 'Додати в обране'}
      onClick={handleClick}
    >
      {isFavorite ? '♥' : '♡'}
    </button>
  )
}
