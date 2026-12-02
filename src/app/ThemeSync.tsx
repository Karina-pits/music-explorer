import { useEffect } from 'react'
import { useThemeStore } from '@/features/theme/model/themeStore'

/** Записує поточну тему в атрибут data-theme на <html>, і CSS-змінні перемикають палітру */
export function ThemeSync() {
  const theme = useThemeStore((state) => state.theme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return null
}
