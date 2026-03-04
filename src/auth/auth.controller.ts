import { BadRequestException, Body, Controller, Post } from '@nestjs/common'
import { AuthService } from './auth.service'

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /**
   * POST /auth
   * Body: { id_token: string }
   *
   * Authenticates the user via Google ID token.
   * Internally fetches a challenge, signs it with the app private key,
   * then calls the user API. Returns the JWT and user info.
   *
   * The `token` in the response should be used as:
   *   Authorization: Bearer <token>
   */
  @Post()
  async login(@Body() body: { id_token?: string }) {
    if (!body.id_token) throw new BadRequestException('id_token is required')
    return this.authService.loginWithGoogle(body.id_token)
  }
}
