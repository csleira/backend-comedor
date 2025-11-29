# DOCKERFILE: COMO CONSTRUIR LA IMAGEN PARA GENERAR LUEGO UN CONTENEDOR, en este caso NODE.JS
# Node LTS estable y compatible con bcrypt basada en Debian
FROM node:22-slim

# Directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar dependencias de producción
RUN npm install

# Copiar el resto del proyecto
COPY . .

# Varable de entorno, sirve para decirle a tu aplicación dentro del contenedor que está corriendo
# en modo PRODUCCIÓN dentro de un contenedor Docker
ENV NODE_ENV=production
ENV DEPLOY_ENV=docker

# Puerto expuesto (el mismo de tu Express)
# Indica que la aplicación escuchará en el puerto 3000 dentro del contenedor.
# NOTA: esto no abre puertos; es solo informativo. El mapeo se hace en docker-compose.
EXPOSE 3000

# Comando para producción que ejecuta la app, usando el script npm run docker
CMD ["npm","run", "docker"]
