import type { DomainCheckDto } from './domain-check.dto'
import type { PaginatedDto } from '@/api/_shared/pagination.dto'

export type ListDomainChecksResponseDto = PaginatedDto<DomainCheckDto>
