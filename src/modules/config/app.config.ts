import { envSchema } from '@/modules/config/env.validation.js'
import { registerAs } from '@nestjs/config'

export const appConfig = registerAs('app', () => {
  const env = envSchema.parse(process.env)

  return {
    name: env.APP_NAME,
    environment: env.NODE_ENV,
    host: env.APP_HOST,
    port: env.APP_PORT,
    apiPrefix: env.API_PREFIX,

    isDevelopment: env.NODE_ENV === 'development',
    isProduction: env.NODE_ENV === 'production',
    isTest: env.NODE_ENV === 'test',
  }
})
