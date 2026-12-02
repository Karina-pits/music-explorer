import { lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import { AppLayout } from './AppLayout'

// Code splitting: lazy завантажує кожну сторінку окремим файлом лише тоді, коли вона потрібна
const SearchPage = lazy(() => import('@/pages/SearchPage').then((module) => ({ default: module.SearchPage })))
const TrackPage = lazy(() => import('@/pages/TrackPage').then((module) => ({ default: module.TrackPage })))
const ArtistPage = lazy(() => import('@/pages/ArtistPage').then((module) => ({ default: module.ArtistPage })))
const FavoritesPage = lazy(() => import('@/pages/FavoritesPage').then((module) => ({ default: module.FavoritesPage })))
const PlaylistsPage = lazy(() => import('@/pages/PlaylistsPage').then((module) => ({ default: module.PlaylistsPage })))
const PlaylistDetailsPage = lazy(() =>
  import('@/pages/PlaylistDetailsPage').then((module) => ({ default: module.PlaylistDetailsPage })),
)
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })))

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/search" replace />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="tracks/:trackId" element={<TrackPage />} />
        <Route path="artists/:artistId" element={<ArtistPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="playlists">
          <Route index element={<PlaylistsPage />} />
          <Route path=":playlistId" element={<PlaylistDetailsPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
