/** Помилка data-access рівня. status = 0 означає, що відповіді не було (мережа, таймаут). */
export class ApiError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

/** Скасований запит (AbortSignal) не є помилкою для користувача */
export function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError'
}

/** перетворює будь-яку помилку на текст для людини */
export function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.status === 404) return 'Нічого не знайдено'
    return error.message
  }
  if (error instanceof Error) return error.message
  return 'Невідома помилка'
}
