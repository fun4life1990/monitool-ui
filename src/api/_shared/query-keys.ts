import { type MaybeRefOrGetter, toValue } from 'vue'

export const queryKeys = {
  auth: {
    me: ['auth', 'me'] as const,
  },
  domains: {
    all: ['domains'] as const,
    lists: () => ['domains', 'list'] as const,
    list: (page: MaybeRefOrGetter<number>) => ['domains', 'list', { page: toValue(page) }] as const,
    detail: (id: MaybeRefOrGetter<number>) => ['domains', 'detail', toValue(id)] as const,
  },
  checks: {
    all: ['checks'] as const,
    forDomain: (domainId: MaybeRefOrGetter<number>) => ['checks', toValue(domainId)] as const,
    list: (domainId: MaybeRefOrGetter<number>, page: MaybeRefOrGetter<number>) =>
      ['checks', toValue(domainId), { page: toValue(page) }] as const,
  },
}
