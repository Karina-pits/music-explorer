import type { Album } from '@/domain/music'
import { Artwork } from '@/shared/ui/Artwork'
import { formatYear } from '@/shared/lib/format'
import './AlbumCard.scss'
//картка альбому
export function AlbumCard({ album }: { album: Album }) {
  return (
    <li className="album-card">
      <Artwork src={album.artworkUrl} alt={`Обкладинка альбому ${album.title}`} size="lg" />
      <h3 className="album-card__title">{album.title}</h3>
      <p className="album-card__meta">
        {formatYear(album.releaseDate)} · {album.genre}
        {album.trackCount !== null && ` · ${album.trackCount} тр.`}
      </p>
      {album.storeUrl && (
        <a className="album-card__link" href={album.storeUrl} target="_blank" rel="noreferrer">
          Відкрити в Apple Music ↗
        </a>
      )}
    </li>
  )
}
