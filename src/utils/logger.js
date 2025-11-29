// CLASE Logger: revisa el entorno e imprime un mensaje en consola con un formato personal, 
// recibe 2 parametros, el mensaje y un objeto
// tiene un getter timestap, solo lectura y se actualiza cada vez q se usa y 3 metodos (info, error y debug), 
// exporta una sola instancia en toda la aplicacion, todo el codigo usa el mismo  logger

import chalk from "chalk";
import env from "../config/environment.js";

class Logger {
  
  get timestamp() {
    return new Date().toISOString();
  }

  info(message, meta = {}) {
    if ( !env.app.isProduction) {
      console.log( chalk.blue('[INFO]'), this.timestamp, message, meta);
    }
  }

  warning(message, meta = {}) {
    console.log( chalk.yellow('[WARNING]'),this.timestamp, message, meta);
  }
  
  error(message, meta = {}) {
    console.error( chalk.red('[ERROR]'),this.timestamp, message, meta);
  }

  debug(message, meta = {}) {
    if (env.app.isDevelop) {
      console.log( chalk.magenta('[DEBUG]'), this.timestamp, message, meta);
    }
  }
}

export const logger = new Logger();
