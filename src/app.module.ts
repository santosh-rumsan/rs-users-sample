import { Module } from '@nestjs/common'
import { RsOfficeModule } from './rsoffice/rsoffice.module'
import { AuthModule } from './auth/auth.module'
import { ResourceModule } from './resource/resource.module'

@Module({
  imports: [RsOfficeModule, AuthModule, ResourceModule],
})
export class AppModule {}
