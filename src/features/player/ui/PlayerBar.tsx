import { useEffect, useRef } from 'react'
import { useToastStore } from '@/features/toasts/model/toastStore'
import { usePlayerStore } from '../model/playerStore'
import './PlayerBar.scss'

/** Єдиний <audio> застосунку: синхронізується зі станом Zustand-стору */
export function PlayerBar() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const currentTrack = usePlayerStore((state) => state.currentTrack)
  const isPlaying = usePlayerStore((state) => state.isPlaying)
  const toggle = usePlayerStore((state) => state.toggle)
  const pause = usePlayerStore((state) => state.pause)
  const stop = usePlayerStore((state) => state.stop)
  const notify = useToastStore((state) => state.notify)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.play().catch(() => {
        pause()
        notify('Не вдалося відтворити превʼю', 'error')
      })
    } else {
      audio.pause()
    }
  }, [currentTrack, isPlaying, pause, notify])

  if (!currentTrack?.previewUrl) return null

  return (
    <div className="player-bar" role="region" aria-label="Програвач превʼю">
      <audio key={currentTrack.id} ref={audioRef} src={currentTrack.previewUrl} onEnded={pause} />
      <button
        type="button"
        className="player-bar__button"
        aria-label={isPlaying ? 'Пауза' : 'Відтворити'}
        onClick={toggle}
      >
        {isPlaying ? '❚❚' : '▶'}
      </button>
      <div className="player-bar__info">
        <p className="player-bar__title">{currentTrack.title}</p>
        <p className="player-bar__artist">{currentTrack.artistName}</p>
      </div>
      <button type="button" className="player-bar__close" aria-label="Закрити програвач" onClick={stop}>
        ×
      </button>
    </div>
  )
}
