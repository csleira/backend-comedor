// ENVIRONMENT.JS: Permite cargar las variables de entorno (.ENV) en un objeto de configuracion.
// 15.11.25: se pasa de constantes a un objeto que contiene las propiedades app, db y security y se
//           pasan freezados para que no se puedan modificar durante la ejecucion
// 15.11.25: se eliminan los valores por defecto y se controlan por esquema (ZOD)
// 22.11.25: se agregan las variables uploadDirImages, uploadDirDocs, uploadPathImage, uploadPathDocs,
//           uploadURLImages, uploadURLDocs para subir archivos a la app en files.
// 29.11.25: se quita el logger por console para evitar dependencias circulares
// 29.11.25: se agrega el archivo env.prod para usar en el contenedor de docker para produccion

import dotenv from "dotenv"; // Importa la dependencia para manejo de variables de entorno (.env)
import fs from "fs";         // Importa la dependencia fs pra manejo de archivos
import { createEnvSchema } from "../schemas/environment.schema.js"; // Importa la dependencia para controlar las variables de entorno



// Segun las  variables NODE_ENV y DEPLOY_ENV, pasadas por el script de arranque se define si se usa un archivo .env ycual
let envFile;

// Desarrollo local → archivo `.env.dev`
if (process.env.NODE_ENV === 'development') {
    envFile = '.env.dev';
}
// Producción externa → archivo `.env`
else if (process.env.DEPLOY_ENV === 'server') {
    envFile = '.env';
}
// Docker → no usamos archivo, tomamos variables del contenedor
else if (process.env.DEPLOY_ENV === 'docker') {
    envFile = null;
}

// Si se usa archivo de variables, verificamos que exista y lo cargamos 
if (envFile) {
    if (!fs.existsSync(envFile)) {
        console.error(`⚠️ Archivo de variables ${envFile} no encontrado`);
        throw new Error(`⚠️ Archivo de variables ${envFile} no encontrado`);
    }

    // Carga las variables de entorno desde un archivo .env a objeto process.env de NODE. 
    // mediante la propiedad oficial path, le decimos que archivo tiene que cargar en lugar del .env por defecto
    // mediante la propiedad oficial debug, cuando esta en true dotenv imprime en consola informacion util
    dotenv.config({
        path: envFile,
        debug: process.env.NODE_ENV === 'development'
    });
} else {
    console.log('⚠️ Cargando variables directamente del contenedor (Docker)');
}


// Le paso al esquema el objeto process.env con las variables
const environmentParsed = createEnvSchema.safeParse(process.env);

if( !environmentParsed.success ) {
  console.error(environmentParsed.error.flatten().fieldErrors);
  throw new Error('⚠️ Variables de entorno invalidas. Revisar el archivo .env');
}

// Cargo los valores correctos y parseados de la propiedad data del objeto zod en una variable env
const env = environmentParsed.data;

// Exporto el objeto freezado para que no se modifiquen los valores
export default Object.freeze( {

    app: Object.freeze( { 
        port: env.APP_PORT,
        domain: env.APP_DOMAIN,
        environment:env.NODE_ENV,
        deployment:env.DEPLOY_ENV,
        isDevelop: env.NODE_ENV === 'development',
        isProduction:env.NODE_ENV === 'production',
        isStage: env.NODE_ENV === 'staging',
    } ),

    db: Object.freeze( {
        engine: env.DB_ENGINE,
        host: env.DB_HOST,
        port: env.DB_PORT,
        name: env.DB_DATABASE,
        user: env.DB_USER,
        pass: env.DB_PASSWORD,
    } ),

    security: Object.freeze( {
        bcryptSaltRounds: env.BCRYPT_SALT_ROUNDS,
        jwtAccessSecretKey: env.JWT_ACCESS_SECRET_KEY,
        jwtAccessExpiresIn: env.JWT_ACCESS_EXPIRES_IN,
        jwtRefreshSecretKey: env.JWT_REFRESH_SECRET_KEY,
        jwtRefreshExpiresIn: env.JWT_REFRESH_EXPIRES_IN,
        twoFactorCodeTTLMinutes: env.TWO_FACTOR_CODE_TTL_MINUTES,
    } ),

    files: Object.freeze( {
        uploadDirImages: env.UPLOAD_DIR_IMAGES,
        uploadDirDocs: env.UPLOAD_DIR_DOCS,
        uploadPathImage: env.UPLOAD_PATH_IMAGES,
        uploadPathDocs: env.UPLOAD_PATH_DOCS,
        uploadURLImages: `http://${env.APP_DOMAIN}:${env.APP_PORT}${env.UPLOAD_PATH_IMAGES}`,
        uploadURLDocs:  `http://${env.APP_DOMAIN}:${env.APP_PORT}${env.UPLOAD_PATH_DOCS}`,
    })

} );



