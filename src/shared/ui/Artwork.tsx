import './Artwork.scss'

interface ArtworkProps {
  src: string | null
  alt: string
  size?: 'sm' | 'md' | 'lg'
}

/** Обкладинка з запасним варіантом, якщо зображення немає */
export function Artwork({ src, alt, size = 'md' }: ArtworkProps) {
  if (!src) {
    return (
      <div className={`artwork artwork--${size} artwork--empty`} role="img" aria-label={alt}>
        ♪
      </div>
    )
  }

  return <img className={`artwork artwork--${size}`} src={src} alt={alt} loading="lazy" />
}
