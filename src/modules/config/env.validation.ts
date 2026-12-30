import z from 'zod'

export const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),

  APP_NAME: z.string().trim().min(1).default('base_nest_backend'),

  APP_HOST: z.string().trim().min(1).default('127.0.0.1'),

  APP_PORT: z.coerce.number().int().min(1).max(65535).default(3000),

  API_PREFIX: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]+$/)
    .default('api'),
})

export type EnvVariables = z.infer<typeof envSchema>

export function validateEnv(config: Record<string, unknown>): EnvVariables {
  const result = envSchema.safeParse(config)

  if (!result.success) {
    const errors = result.error.issues
      .map((issue) => {
        return `${issue.path.join('.')} - ${issue.message}`
      })
      .join('\n')

    throw new Error(`Invalid environment variables:\n${errors}`)
  }

  return result.data
}
