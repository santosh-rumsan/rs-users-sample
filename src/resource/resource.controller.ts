import { Controller, Get, Req, UseGuards } from '@nestjs/common'
import type { Request } from 'express'
import { AuthGuard } from '../auth/auth.guard'

@Controller('resource')
export class ResourceController {
  /**
   * GET /resource
   * Requires: Authorization: Bearer <token>
   *
   * The token must be a valid JWT issued by the user API for this app.
   * The guard verifies it locally using the API's public key.
   */
  @Get()
  @UseGuards(AuthGuard)
  getProtectedResource(@Req() req: Request & { user: unknown }) {
    return {
      message: 'You have access to this protected resource!',
      user: req.user,
    }
  }
}
