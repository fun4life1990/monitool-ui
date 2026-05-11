import type { DomainMethod } from '../responses/domain.dto'

export interface CreateDomainRequestDto {
  url: string
  name?: string | null
  method?: DomainMethod
  interval_seconds?: number
  timeout_ms?: number
  notify_email?: string | null
  is_active?: boolean
}
