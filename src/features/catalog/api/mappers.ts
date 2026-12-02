import type { Album, Artist, Track } from '@/domain/music'
import type { ItunesItem } from './itunesDto'
//перекладач DTO → домен
/** Обкладинки приходять 100x100: просимо більший розмір у тому ж CDN */
function upscaleArtwork(url: string | undefined): string | null {
  return url ? url.replace('100x100', '300x300') : null
}

/** DTO → domain. Повертає null, якщо елемент не є піснею або не має обовʼязкових полів. */
export function toTrack(item: ItunesItem): Track | null {
  if (
    item.wrapperType !== 'track' ||
    (item.kind !== undefined && item.kind !== 'song') ||
    item.trackId === undefined ||
    !item.trackName ||
    item.artistId === undefined ||
    !item.artistName
  ) {
    return null
  }

  return {
    id: item.trackId,
    title: item.trackName,
    artistId: item.artistId,
    artistName: item.artistName,
    albumId: item.collectionId ?? null,
    albumName: item.collectionName ?? 'Single',
    genre: item.primaryGenreName ?? 'Unknown',
    artworkUrl: upscaleArtwork(item.artworkUrl100),
    previewUrl: item.previewUrl ?? null,
    durationMs: item.trackTimeMillis ?? null,
    releaseDate: item.releaseDate ?? null,
    trackNumber: item.trackNumber ?? null,
    explicit: item.trackExplicitness === 'explicit',
    storeUrl: item.trackViewUrl ?? null,
  }
}
//Функції toTrack, toAlbum, toArtist перетворюють сирі дані
//  на мої моделі й повертають null для некоректних елементів;
export function toAlbum(item: ItunesItem): Album | null {
  if (
    item.wrapperType !== 'collection' ||
    item.collectionId === undefined ||
    !item.collectionName ||
    item.artistId === undefined ||
    !item.artistName
  ) {
    return null
  }

  return {
    id: item.collectionId,
    title: item.collectionName,
    artistId: item.artistId,
    artistName: item.artistName,
    artworkUrl: upscaleArtwork(item.artworkUrl100),
    releaseDate: item.releaseDate ?? null,
    genre: item.primaryGenreName ?? 'Unknown',
    trackCount: item.trackCount ?? null,
    storeUrl: item.collectionViewUrl ?? null,
  }
}

export function toArtist(item: ItunesItem): Artist | null {
  if (item.wrapperType !== 'artist' || item.artistId === undefined || !item.artistName) return null

  return {
    id: item.artistId,
    name: item.artistName,
    genre: item.primaryGenreName ?? null,
    storeUrl: item.artistLinkUrl ?? null,
  }
}

export function compact<T>(items: (T | null)[]): T[] {
  return items.filter((item): item is T => item !== null)
}
