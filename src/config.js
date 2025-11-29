
import dotenv from "dotenv";     // Importa la dependencia para manejo de env
dotenv.config();                 // Carga las variables de entorno en process.env

export const APP_PORT = process.env.APP_PORT || 3000;

export const DB_HOST = process.env.DB_HOST;
export const DB_PORT = process.env.DB_PORT
export const DB_DATABASE = process.env.DB_DATABASE;
export const DB_USER = process.env.DB_USER;
export const DB_PASSWORD = process.env.DB_PASSWORD;

export const BCRYPT_SALT_ROUNDS = process.env.BCRYPT_SALT_ROUNDS;
export const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY;

export const UPLOAD_DIR_IMAGES=process.env.UPLOAD_DIR_IMAGES;
export const UPLOAD_DIR_DOCS=process.env.UPLOAD_DIR_DOCS;

export const UPLOAD_PATH_IMAGES=process.env.UPLOAD_PATH_IMAGES;
export const UPLOAD_PATH_DOCS=process.env.UPLOAD_PATH_DOCS;