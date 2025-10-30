import express from "express";               // Importa el paquete express
import morgan from 'morgan'                  // Para ver las peticiones en consola
import cookieParser from "cookie-parser";    // Midleware para parser las cookie
import cors from "cors";                     // Middleware para controlar que dominios acceden a la API 
import { testDBConnection } from "./db.js";

import { APP_PORT } from './config.js';      // Importa las variables del archivo CONFIG

import userRouter from './routes/user.routes.js';
import drinkRouter from './routes/drink.routes.js';


const app = express();

// Deshabilita el envio de la version en la respuesta del servidor
app.disable('x-powered-by');

// Usar cors con la config. por defecto permite todos los dominios
app.use(cors());
app.use(morgan('dev'));
app.use(express.json()); 
app.use(cookieParser());

//Todos los recursos que sean User se indentifican con /users
app.use('/users', userRouter);
//Todos los recursos que sean Drinks se indentifican con /drinks
app.use('/drinks', drinkRouter);


// Test de BD
(async () => {
  const dbOK = await testDBConnection();
  if (!dbOK) {
    console.error('⚠️ Abortando: no se pudo conectar a la BD.');
    process.exit(1);
  }
})();

app.listen(APP_PORT, () => {
    console.log(`🚀 El servidor esta escuchando en el puerto http://localhost:${APP_PORT}`);
});


