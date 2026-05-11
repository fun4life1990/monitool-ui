export interface PaginationMetaDto {
  current_page: number
  from: number | null
  last_page: number
  path: string
  per_page: number
  to: number | null
  total: number
}

export interface PaginationLinksDto {
  first: string | null
  last: string | null
  prev: string | null
  next: string | null
}

export interface PaginatedDto<T> {
  data: T[]
  links: PaginationLinksDto
  meta: PaginationMetaDto
}
