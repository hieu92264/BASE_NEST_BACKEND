import { existsSync } from 'node:fs'
import { NestFactory } from '@nestjs/core'
import { AppModule } from '@/app.module.js'
import { Logger } from '@nestjs/common'

async function bootstrap() {
  if (existsSync('.env')) {
    process.loadEnvFile('.env')
  }

  const app = await NestFactory.create(AppModule)

  const host = process.env.HOST ?? '127.0.0.1'
  const port = Number(process.env.PORT ?? 3000)

  app.setGlobalPrefix('api')

  app.enableShutdownHooks()

  await app.listen(port, host)

  Logger.log(`Server is running at http://${host}:${port}/api`, 'Bootstrap')
}
await bootstrap()
