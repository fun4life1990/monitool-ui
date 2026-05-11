import type { DomainDto } from './domain.dto'
import type { PaginatedDto } from '@/api/_shared/pagination.dto'

export type ListDomainsResponseDto = PaginatedDto<DomainDto>
