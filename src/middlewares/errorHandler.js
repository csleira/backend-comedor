import { logger } from "../utils/logger.js";

export function errorHandler(err, req, res, next) {
  
  logger.error('💥 [ERROR GLOBAL] No controlado', { 
        error: err,
        path: req.path,
        method: req.method,
        ip: req.ip
    });

  // res.headersSent es una propiedad de Express (y del objeto ServerResponse de Node) 
  // que indica si los encabezados HTTP de la respuesta ya fueron enviados al cliente.
  // si ya se enviaron los headers (entonces NO puedes enviar otra respuesta y se delega a express), 
  // pero sino se ha enviado nada, puedes responder sin problema.
  if (res.headersSent) {
    return next(err);
  }

  const status = err.statusCode ?? 500;
  const message = err.message ?? 'Ha ocurrido un error inesperado';

  return res.status(status).json({
    message,
    ...(err.details ? { details: err.details} : {}),
  })

}