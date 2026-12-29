import { NestFactory } from '@nestjs/core'
import { AppModule } from '@/app.module.js'
import { Logger } from '@nestjs/common'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  const port = process.env.PORT ?? 3000

  app.setGlobalPrefix('api')

  app.enableShutdownHooks()

  await app.listen(port)

  Logger.log(`Server is running at ${await app.getUrl()}/api`, 'Bootstrap')
}
await bootstrap()
