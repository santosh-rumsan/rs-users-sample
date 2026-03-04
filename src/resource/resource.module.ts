import { Module } from '@nestjs/common'
import { AuthModule } from '../auth/auth.module'
import { ResourceController } from './resource.controller'

@Module({
  imports: [AuthModule],
  controllers: [ResourceController],
})
export class ResourceModule {}
