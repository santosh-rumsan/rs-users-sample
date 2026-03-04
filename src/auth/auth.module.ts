import { Module } from '@nestjs/common'
import { AuthController } from './auth.controller'
import { AuthGuard } from './auth.guard'
import { AuthService } from './auth.service'
import { CryptoService } from './crypto.service'

@Module({
  controllers: [AuthController],
  providers: [AuthService, AuthGuard, CryptoService],
  exports: [AuthGuard, CryptoService],
})
export class AuthModule {}
