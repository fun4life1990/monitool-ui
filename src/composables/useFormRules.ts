export type Rule<T = unknown> = (value: T) => true | string

export const rules = {
  required: (message = 'Required'): Rule<unknown> => v =>
    (v === undefined || v === null || v === '' ? message : true),

  email: (message = 'Invalid email'): Rule<string | null | undefined> => v =>
    (!v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? true : message),

  url: (message = 'Invalid URL'): Rule<string | null | undefined> => v => {
    if (!v) return true
    try {
      new URL(v)
      return true
    } catch {
      return message
    }
  },

  maxLength: (max: number, message?: string): Rule<string | null | undefined> => v =>
    (!v || v.length <= max ? true : message ?? `Max ${max} characters`),

  minNumber: (min: number, message?: string): Rule<number | string | null | undefined> => v => {
    if (v === '' || v === null || v === undefined) return true
    const n = Number(v)
    return Number.isFinite(n) && n >= min ? true : (message ?? `Must be ≥ ${min}`)
  },

  maxNumber: (max: number, message?: string): Rule<number | string | null | undefined> => v => {
    if (v === '' || v === null || v === undefined) return true
    const n = Number(v)
    return Number.isFinite(n) && n <= max ? true : (message ?? `Must be ≤ ${max}`)
  },

  integer: (message = 'Must be an integer'): Rule<number | string | null | undefined> => v => {
    if (v === '' || v === null || v === undefined) return true
    const n = Number(v)
    return Number.isInteger(n) ? true : message
  },

  sameAs: <T>(other: () => T, message = 'Values do not match'): Rule<T> => v =>
    (v === other() ? true : message),
}
