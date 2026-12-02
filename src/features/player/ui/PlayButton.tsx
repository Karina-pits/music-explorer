import type { Track } from '@/domain/music'
import { usePlayerStore } from '../model/playerStore'
import './PlayButton.scss'

export function PlayButton({ track }: { track: Track }) {
  const isCurrent = usePlayerStore((state) => state.currentTrack?.id === track.id)
  const isPlaying = usePlayerStore((state) => state.isPlaying)
  const play = usePlayerStore((state) => state.play)
  const toggle = usePlayerStore((state) => state.toggle)

  const isActive = isCurrent && isPlaying

  if (!track.previewUrl) {
    return (
      <button type="button" className="play-button" disabled title="Для цього треку немає превʼю">
        ▶
      </button>
    )
  }

  return (
    <button
      type="button"
      className={`play-button${isActive ? ' play-button--active' : ''}`}
      aria-label={isActive ? `Пауза: ${track.title}` : `Слухати превʼю: ${track.title}`}
      title={isActive ? 'Пауза' : 'Слухати превʼю (30 с)'}
      onClick={() => (isCurrent ? toggle() : play(track))}
    >
      {isActive ? '❚❚' : '▶'}
    </button>
  )
}
