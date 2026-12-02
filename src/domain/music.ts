/** Domain-моделі, з якими працює весь UI (формат API від них ізольований у features/catalog/api) */
//Це «словник» застосунку: як виглядають мої сутності, незалежно від формату API.
//Track, Album, Artist — дані з сервера (приходять із iTunes).
export interface Track {
  id: number
  title: string
  artistId: number
  artistName: string
  albumId: number | null
  albumName: string
  genre: string
  artworkUrl: string | null
  /** 30-секундне превʼю (m4a) */
  previewUrl: string | null
  durationMs: number | null
  releaseDate: string | null
  trackNumber: number | null
  explicit: boolean
  storeUrl: string | null
}

export interface Album {
  id: number
  title: string
  artistId: number
  artistName: string
  artworkUrl: string | null
  releaseDate: string | null
  genre: string
  trackCount: number | null
  storeUrl: string | null
}

export interface Artist {
  id: number
  name: string
  genre: string | null
  storeUrl: string | null
}

/** Client-owned сутність: зберігається лише в браузері користувача */
export interface Playlist {
  id: string
  name: string
  description: string
  createdAt: string
  tracks: Track[]
}

export interface PlaylistInput {
  name: string
  description: string
}
