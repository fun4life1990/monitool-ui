import type { AxiosError } from 'axios'

export interface ApiErrorDto {
  message: string
}

export interface ApiValidationErrorDto {
  message: string
  errors: Record<string, string[]>
}

export function isValidationError(error: unknown): error is AxiosError<ApiValidationErrorDto> {
  const status = (error as AxiosError | null)?.response?.status
  return status === 422
}

export function extractFieldErrors(error: unknown): Record<string, string[]> {
  if (isValidationError(error)) {
    return error.response?.data?.errors ?? {}
  }
  return {}
}

export function extractErrorMessage(error: unknown): string {
  const data = (error as AxiosError<ApiErrorDto> | null)?.response?.data
  return data?.message ?? (error as Error)?.message ?? 'Unexpected error'
}
