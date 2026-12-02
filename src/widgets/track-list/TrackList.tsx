import { useState } from 'react'
import type { ReactNode } from 'react'
import type { Track } from '@/domain/music'
import { AddToPlaylistDialog } from '@/features/playlists/ui/AddToPlaylistDialog'
import { TrackCard } from '../track-card/TrackCard'
import './TrackList.scss'

interface TrackListProps {
  tracks: Track[]
  renderAction?: (track: Track) => ReactNode
}

/** Список треків + один спільний діалог «Додати в плейлист» */
export function TrackList({ tracks, renderAction }: TrackListProps) {
  const [trackToAdd, setTrackToAdd] = useState<Track | null>(null)

  return (
    <>
      <ul className="track-list">
        {tracks.map((track) => (
          <TrackCard key={track.id} track={track} onAddToPlaylist={setTrackToAdd} action={renderAction?.(track)} />
        ))}
      </ul>
      <AddToPlaylistDialog track={trackToAdd} onClose={() => setTrackToAdd(null)} />
    </>
  )
}
