// Este middleware valida el cuerpo (req.body) de una solicitud HTTP (por ejemplo, un POST) usando un esquema de Zod.
// Si los datos cumplen con las reglas del esquema, guarda los datos validados (y "limpios") de nuevo en req.body
// Si los datos NO cumplen con las reglas del esquema devuelve un array con la lista de errores al frontend.

import { ZodError } from "zod";

export const ValidateBody = (schema) => (req, res, next) => {
  try {
    const new_body = schema.parse(req.body);
    req.body = new_body;
    next();

  } catch (zod_error) {
      res.status(400).json({
        message: "Errores de Validación",
        errors: errorZod(zod_error)
    });
  }
};

const errorZod = (oZodError) => {
    // Extraigo los mensajes de cada error y lo agrego a un array de strings
    const aErrors = oZodError.issues.map(issue => issue.message);
  return aErrors
}