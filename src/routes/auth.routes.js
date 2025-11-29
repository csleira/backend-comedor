// Clase que nos permite crear un enrutador 
import { Router } from 'express'    
// Clase Controller del modelo MVC
import { UserController } from '../controllers/user.controller.js'; 
// Middleware para validar el esquema de usuario
import { ValidateBody } from '../middlewares/validateBody.js';
import { createUserSchema } from '../schemas/user.schema.js';


const authRouter = Router();

authRouter.post('/register', ValidateBody(createUserSchema), UserController.registerUser);
authRouter.post('/login', UserController.loginUser);
authRouter.post('/logout', UserController.logoutUser);

export default authRouter;