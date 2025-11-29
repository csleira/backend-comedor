import { createApp } from './app.js';           // Importa  la funcion para crear la app
import env from './config/environment.js';      // Importa las variables del archivo environment.js
import { logger } from './utils/logger.js';     // Importa la funcion logger 
import { testDBConnection } from "./database/postgresql.js";   // Importa la funcion para ver el estado del servidor de BD


const app = createApp();

// Defino la funcion para arrancar el servidor que controle si el servidor de BD esta ok
async function startServer() {

  try {
     const dbOK = await testDBConnection();
      if (dbOK) {
          app.listen(env.app.port, () => {
            logger.info('🚀 Servidor corriendo' , {
            url: `http://${env.app.domain}:${env.app.port}`,
            environment: env.app.environment,
          })
        });
      } else {
          logger.error('⚠️ El servidor de BD no responde', {})
          process.exit(1);
      }
  } catch (error) {
      logger.error('💥 Error no controlado al incial el servidor' , { error })
      process.exit(1);
  }

};

// Llama a la funcion para inciar el servicio si no hay errores
startServer();




