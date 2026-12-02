import { QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router'
import { queryClient } from '@/shared/lib/queryClient'
import { AppRoutes } from './routes'
import { ThemeSync } from './ThemeSync'
//QueryClientProvider дає всім компонентам доступ до кешу запитів;
//BrowserRouter вмикає маршрути; basename потрібен для GitHub Pages (сайт живе в /<repo>/).
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <ThemeSync />
        <AppRoutes />
      </BrowserRouter>
    </QueryClientProvider>
  )
}
