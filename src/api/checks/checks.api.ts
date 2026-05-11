import type { ListDomainChecksRequestDto } from './dto/requests/list-domain-checks-request.dto'
import type { ListDomainChecksResponseDto } from './dto/responses/list-domain-checks-response.dto'
import { api } from '@/plugins/axios'

export const checksApi = {
  listForDomain: (domainId: number, params: ListDomainChecksRequestDto): Promise<ListDomainChecksResponseDto> =>
    api.get<ListDomainChecksResponseDto>(`/api/v1/domains/${domainId}/checks`, { params }).then(r => r.data),
}
