import { QueryClient } from '@tanstack/react-query'
import { ApiError } from '../api/errors'

/**
 * Єдиний QueryClient застосунку: кеш server state.
 * iTunes Search API обмежений приблизно 20 запитами на хвилину, тому дані довго
 * вважаються свіжими, а кількість автоматичних повторів мінімальна.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,// 5 хв дані вважаються свіжими
      gcTime: 30 * 60 * 1000,// 30 хв зберігаються в кеші
      refetchOnWindowFocus: false,
      retry: (failureCount, error) => !(error instanceof ApiError && error.status === 404) && failureCount < 1,
    },
  },
})
