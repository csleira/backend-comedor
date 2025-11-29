// DB.JS: Configuracion de acceso a la Base de Datos usando las variables de environment.js

import pg from 'pg'
import env from '../config/environment.js'

export const dbPool = new pg.Pool({
    host: env.db.host,
    port: env.db.port,
    database: env.db.name,
    user: env.db.user,
    password: env.db.pass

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

