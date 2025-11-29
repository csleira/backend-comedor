// Configuracion de acceso a la Base de Datos

import pg from 'pg'
import {logger} from './utils/logger.js';         // Importa la funcion logger 
import { DB_HOST, DB_PORT, DB_DATABASE, DB_USER,DB_PASSWORD } from './config.js'

export const dbPool = new pg.Pool({
    host: DB_HOST,
    port: DB_PORT,
    database: DB_DATABASE,
    user: DB_USER,
    password: DB_PASSWORD

})

// Función para testear la conexión
export const testDBConnection = async () => {
  try {
    const result = await dbPool.query('SELECT NOW()');
    logger.info(`✅ Conectado a la base de datos: ${result.rows[0].now}`, {});
    return true;
  } catch (error) {
      logger.error('❌ Error al conectar a la base de datos:', { error });
      return false;
  }
};

