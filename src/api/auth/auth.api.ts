import type { LoginRequestDto } from './dto/requests/login-request.dto'
import type { RegisterRequestDto } from './dto/requests/register-request.dto'
import type { AuthResponseDto } from './dto/responses/auth-response.dto'
import type { MeResponseDto } from './dto/responses/me-response.dto'
import type { UserDto } from './dto/responses/user.dto'
import { api } from '@/plugins/axios'

export const authApi = {
  login: (body: LoginRequestDto) =>
    api.post<AuthResponseDto>('/api/v1/auth/login', body).then(r => r.data),

  register: (body: RegisterRequestDto) =>
    api.post<AuthResponseDto>('/api/v1/auth/register', body).then(r => r.data),

  logout: () =>
    api.post<void>('/api/v1/auth/logout').then(() => undefined),

  me: (): Promise<UserDto> =>
    api.get<MeResponseDto>('/api/v1/auth/me').then(r => r.data.data),
}
