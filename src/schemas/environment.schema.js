import z from 'zod'

// Define un esquema para validar los datos Environment (.env), que lo utiliza el environment.js del config 
export const createEnvSchema = z.object({
    NODE_ENV: z.enum(['development','staging','production']).default('development'),
    DEPLOY_ENV: z.enum(['docker','server','localhost']).default('docker'),
    APP_PORT: z.coerce.number().int().min(1024).max(65535).default(3000),
    APP_DOMAIN: z.string().default('localhost'),
    DB_ENGINE: z.enum(['postgres','mongo','mysql','mssql']).default('postgres'),
    DB_HOST: z.string().default('localhost'),
    DB_PORT: z.coerce.number().int().min(1024).max(65535).default(5432),
    DB_DATABASE: z.string().default('localhost'),
    DB_USER: z.string().min(1, 'Debe indicar el nombre de la BD'),
    DB_PASSWORD: z.string().min(1, 'Debe indicar una contrasena valida para la BD'),
    BCRYPT_SALT_ROUNDS: z.coerce.number().int().min(1).max(25).default(10),
    JWT_ACCESS_SECRET_KEY: z.string().min(32, 'JWT ACCESS SECRET KEY debe tener al menos 32 caracteres'),
    JWT_ACCESS_EXPIRES_IN: z.string().min(2).default('1h'),
    JWT_REFRESH_SECRET_KEY: z.string().min(32, 'JWT REFRESH SECRET KEY debe tener al menos 32 caracteres'),
    JWT_REFRESH_EXPIRES_IN: z.string().min(2).default('1h'),
    TWO_FACTOR_CODE_TTL_MINUTES: z.coerce.number().int().min(1).max(30).default(10),
    UPLOAD_DIR_IMAGES: z.string(),
    UPLOAD_DIR_DOCS: z.string(),
    UPLOAD_PATH_IMAGES: z.string(),
    UPLOAD_PATH_DOCS: z.string(),
})