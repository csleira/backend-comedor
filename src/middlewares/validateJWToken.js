// Este middleware recupera el JWToken de la cookie access_token o del localstorage y pone los datos guardados en
// la variable user de la request, para que esten disponibles en los ENDPOINTs.
// Cada ENDPOINT debe controlar los datos para permitir o no el ingreso:
// si no hay token->No esta logueado, no se permite el acceso
// si el rol pasado por cookie, es inferior tampoco se permite el acceso 
// 26.11.25 Se cambia la variable de entorno por env.security.jwtAccessSecretKey
// 13.12.25 Se cambio para usar localStorage 

import jwt from "jsonwebtoken";
import env from "../config/environment.js";

export const ValidateJWToken = () => (req, res, next) => {
  // Busca token en header o cookie
  const authHeader = req.headers['authorization'];
  const token = authHeader?.startsWith('Bearer ') ? authHeader.split(' ')[1] : req.cookies.access_token;

  if (!token) {
      return res.status(401).json({ message: 'Acceso no autorizado' });
  }

  try {
      const data = jwt.verify(token, env.security.jwtAccessSecretKey);
      req.user = data;
      next();
  } catch (error) {
      return res.status(403).json({ message: 'Token inválido o expirado' });
  }
};