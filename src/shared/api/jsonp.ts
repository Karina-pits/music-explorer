import { ApiError } from './errors'

let callbackCounter = 0

/**
 Проблема: iTunes не дозволяє звичайний fetch з браузера (блокує CORS). Рішення: JSONP, тобто запит через тег <script>
 */
export function jsonp<T>(url: string, signal?: AbortSignal, timeoutMs = 10_000): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'))
      return
    }

    callbackCounter += 1
    //Створюється тимчасова глобальна функція з унікальним ім'ям
    const callbackName = `__musicExplorerJsonp${callbackCounter}`
    const registry = window as unknown as Record<string, unknown>
    const script = document.createElement('script')

    const finish = () => {
      window.clearTimeout(timeoutId)
      signal?.removeEventListener('abort', handleAbort)
      script.remove()
    }

    // Після abort/timeout скрипт ще може виконатись: залишаємо no-op, щоб не було помилки в консолі
    const neutralize = () => {
      registry[callbackName] = () => {
        delete registry[callbackName]
      }
    }

    function handleAbort() {
      finish()
      neutralize()
      reject(new DOMException('Aborted', 'AbortError'))
    }

    const timeoutId = window.setTimeout(() => {
      finish()
      neutralize()
      reject(new ApiError(0, 'Час очікування відповіді вичерпано. Спробуйте ще раз'))
    }, timeoutMs)

    registry[callbackName] = (data: T) => {
      finish()
      delete registry[callbackName]
      resolve(data)
    }

    script.onerror = () => {
      finish()
      delete registry[callbackName]
      reject(new ApiError(0, 'Не вдалося отримати дані. Перевірте інтернет або повторіть спробу пізніше'))
    }

    signal?.addEventListener('abort', handleAbort)
    //До адреси додається callback=<ім'я>, і додається тег <script>
    script.src = `${url}${url.includes('?') ? '&' : '?'}callback=${callbackName}`
    document.head.appendChild(script)
  })
}
