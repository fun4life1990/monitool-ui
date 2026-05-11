import type { DomainMethod, DomainStatus } from '@/api/domains/dto/responses/domain.dto'

export interface DomainCheckDto {
  id: number
  status: DomainStatus
  http_status: number | null
  response_time_ms: number | null
  method: DomainMethod
  error: string | null
  checked_at: string
}
