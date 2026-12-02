// GitHub Pages віддає 404.html для невідомих адрес. Копія index.html дозволяє
// SPA-роутеру обробити прямі переходи на /tracks/123 тощо.
import { copyFileSync } from 'node:fs'

copyFileSync('dist/index.html', 'dist/404.html')
console.log('dist/404.html created')
