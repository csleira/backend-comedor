# 🥤 API de Gestión de Comedor version 1.1

Proyecto backend desarrollado con **JavaScript**, **Node.js**, **Express** y **PostgreSQL**.  
Permite gestionar usuarios y bebidas (Drinks) a través de endpoints REST, validados con **Zod** y protegidos con autenticación **JWT**.
Además, se utiliza CORS para permitir la comunicación segura entre el backend y el frontend.

---

🚀 Tecnologías utilizadas

- **Node.js** – Entorno de ejecución para JavaScript en el servidor.  
- **Express** – Framework minimalista para crear APIs REST.  
- **PostgreSQL** – Base de datos relacional utilizada para almacenar la información.  
- **pg** – Cliente oficial de PostgreSQL para Node.js.  
- **Zod** – Librería para validación de datos.  
- **JWT (JSON Web Token)** – Sistema de autenticación de usuarios.  
- **CORS** – Middleware que permite solicitudes entre diferentes orígenes
- **Morgan** – Middleware para loguear las peticiones HTTP en consola.  
- **Insomnia** – Herramienta para probar y documentar endpoints.  
- **DBeaver** – Cliente gráfico para administrar y visualizar la base de datos PostgreSQL.

---

⚙️ Requisitos previos

Asegúrate de tener instalados en tu sistema:

- [Node.js](https://nodejs.org/) v18 o superior  
- [PostgreSQL](https://www.postgresql.org/download/)  
- [DBeaver](https://dbeaver.io/download/) – para conectarte visualmente a la base de datos  
- [Insomnia](https://insomnia.rest/) – para probar la API

---
📄 Licencia

Este proyecto se distribuye bajo la licencia MIT.

✨ Actuaizaciones

15/11/2025 - 16/11/2025
- Se agrega el router indexRouter, para manejar las versiones de /api la inicio
- Se agrega el router authRouter para manejar lo endpoints /auth, login, logout y registro y se separan de /user
- Se agrega la dependencia cross-env para pasar variables de entorno mediante scripts
- El config.js pasa a ser config/environment.js donde mediante el esquema envrionment.schema.js (zod) se controlan y parsean las variables de entorno devolviendo todo en un objeto env.
- El archivo db.js pasa a ser database/postgres.js
- Se agrega un middleware global para manejo de errores en app
- Se agrega la clase Logger para generar un aviso personalizado con el detalle del error ,en ves del console
- Se agrega la funcion Token(), pero NO se implementa



