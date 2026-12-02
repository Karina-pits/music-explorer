/** DTO: формат відповідей iTunes Search/Lookup API (усі поля необовʼязкові, бо тип залежить від wrapperType) */
export interface ItunesItem {
  wrapperType: 'track' | 'collection' | 'artist' | string
  kind?: string
  artistId?: number
  collectionId?: number
  trackId?: number
  artistName?: string
  collectionName?: string
  trackName?: string
  artistLinkUrl?: string
  collectionViewUrl?: string
  trackViewUrl?: string
  previewUrl?: string
  artworkUrl100?: string
  trackTimeMillis?: number
  releaseDate?: string
  primaryGenreName?: string
  trackNumber?: number
  discNumber?: number
  trackCount?: number
  trackExplicitness?: string
}

export interface ItunesResponse {
  resultCount: number
  results: ItunesItem[]
}
