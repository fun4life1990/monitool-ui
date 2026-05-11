import type { CreateDomainRequestDto } from './dto/requests/create-domain-request.dto'
import type { ListDomainsRequestDto } from './dto/requests/list-domains-request.dto'
import type { UpdateDomainRequestDto } from './dto/requests/update-domain-request.dto'
import type { DomainDto } from './dto/responses/domain.dto'
import type { GetDomainResponseDto } from './dto/responses/get-domain-response.dto'
import type { ListDomainsResponseDto } from './dto/responses/list-domains-response.dto'
import { api } from '@/plugins/axios'

export const domainsApi = {
  list: (params: ListDomainsRequestDto): Promise<ListDomainsResponseDto> =>
    api.get<ListDomainsResponseDto>('/api/v1/domains', { params }).then(r => r.data),

  get: (id: number): Promise<DomainDto> =>
    api.get<GetDomainResponseDto>(`/api/v1/domains/${id}`).then(r => r.data.data),

  create: (body: CreateDomainRequestDto): Promise<DomainDto> =>
    api.post<GetDomainResponseDto>('/api/v1/domains', body).then(r => r.data.data),

  update: (id: number, body: UpdateDomainRequestDto): Promise<DomainDto> =>
    api.patch<GetDomainResponseDto>(`/api/v1/domains/${id}`, body).then(r => r.data.data),

  delete: (id: number): Promise<void> =>
    api.delete(`/api/v1/domains/${id}`).then(() => undefined),
}
