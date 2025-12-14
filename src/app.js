import express, { Router } from "express";      // Importa el paquete express
import cors from "cors";                        // Middleware para controlar que dominios acceden a la API 
import { errorHandler } from "./middlewares/errorHandler.js";  // Middleware global para manejo de errores
import morgan from 'morgan'                     // Para ver las peticiones en consola
import cookieParser from "cookie-parser";       // Midleware para parsear las cookies
import indexRouter from './routes/index.routes.js' 

export function createApp() {

    const app = express();

    // Deshabilita el envio de la version en la respuesta del servidor
    app.disable('x-powered-by');

    // Usar cors con la config. por defecto permite todos los dominios
    app.use(cors({
        origin: true, // permite cualquier origen
        credentials: true
    }));
    app.use(morgan('dev'));
    app.use(express.json()); 
    app.use(cookieParser());

    app.get('/health', (req,res) => {
        res.status(200).json({ message: 'El servidor está funcionando correctamente' });
    })

    app.use('/api', indexRouter);

    // Mddleware global para manejo de errores, siempre va al final. Lo llama expresa cuando
    // sucede un error
    app.use(errorHandler);

    return app;

}



