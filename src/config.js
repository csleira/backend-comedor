
import dotenv from "dotenv";     // Importa la dependencia para manejo de env
dotenv.config();                 //

export const APP_PORT = process.env.APP_PORT || 3000;

export const DB_HOST = process.env.DB_HOST;
export const DB_PORT = process.env.DB_PORT
export const DB_DATABASE = process.env.DB_DATABASE;
export const DB_USER = process.env.DB_USER;
export const DB_PASSWORD = process.env.DB_PASSWORD;

export const BCRYPT_SALT_ROUNDS = process.env.BCRYPT_SALT_ROUNDS;
export const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY;
