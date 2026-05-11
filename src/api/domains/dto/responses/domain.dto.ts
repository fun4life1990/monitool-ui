export type DomainMethod = 'GET' | 'HEAD'
export type DomainStatus = 'up' | 'down'

export interface DomainDto {
  id: number
  name: string | null
  url: string
  method: DomainMethod
  interval_seconds: number
  timeout_ms: number
  notify_email: string | null
  is_active: boolean
  last_status: DomainStatus | null
  last_checked_at: string | null
  created_at: string
  updated_at: string
}
