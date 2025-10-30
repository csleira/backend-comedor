// Configuracion de acceso a la Base de Datos

import pg from 'pg'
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
    console.log('✅ Conectado a la base de datos:', result.rows[0].now);
    return true;
  } catch (error) {
      console.error('❌ Error al conectar a la base de datos:', error.message);
      return false;
  }
};

