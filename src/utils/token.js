// FUNCION CreateAccessToken: emplea el metodo jwt.sign(payload, secret, options) para generar un token firmado
// payload es {userId y type}, secret_key y options es la duracion

import jwt from 'jsonwebtoken';
import env from '../config/environment.js';

export function createAccessToken(userId) {
  return jwt.sign(
    { sub: userId,    // El Id del usuario
      role: userRole, // El rol del usuario  
      type: 'access'  // se usa para distinguir entre access token y refresh token
    },
    env.security.jwtSecretKey,
    { expiresIn: env.security.jwtExpiresIn },
  )
}