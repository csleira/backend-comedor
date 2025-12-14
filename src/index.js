// 1.12.2025 Se agregan las funciones sleep y waitForDb para esperar que el servidor de BD levante antes de cancelar la App.
import { createApp } from './app.js';           // Importa  la funcion para crear la app
import env from './config/environment.js';      // Importa las variables del archivo environment.js
import { logger } from './utils/logger.js';     // Importa la funcion logger 
import { testDBConnection } from "./database/postgresql.js";   // Importa la funcion para ver el estado del servidor de BD


const app = createApp();

// Función para esperar un tiempo
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Función para intentar la conexión con reintentos
async function waitForDB(retries = 5, delay = 5000) {
  for (let i = 0; i < retries; i++) {
    try {
      const dbReady = await testDBConnection();
      if (dbReady) return true;
      throw new Error('BD no lista');
    } catch (error) {
      logger.info(`Intento ${i + 1} fallido. Esperando ${delay / 1000}s...`,{});
      await sleep(delay);
    }
  }
  return false;
}

// Defino la funcion para arrancar el servidor que controle si el servidor de BD esta ok
async function startServer() {

  try {
     const dbOK = await waitForDB(10, 3000); // 10 reintentos, 3s cada uno;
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




