import 'dotenv/config'
import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  app.enableCors();
  const port = parseInt(process.env.PORT ?? '4000', 10)
  await app.listen(port)
  console.log(`Sample app is running on: http://localhost:${port}`)
}

bootstrap()
