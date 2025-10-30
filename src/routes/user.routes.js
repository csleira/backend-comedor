// Clase que nos permite crear un enrutador 
import { Router } from 'express'    
// Clase Controller del modelo MVC
import { UserController } from '../controllers/user.controller.js'; 
// Middleware para validar el esquema de usuario
import { ValidateBody } from '../middlewares/validateBody.js';
import { createUserSchema, updateUserSchema } from '../schemas/user.schema.js';
// Middleware para validar el acceso al ENDPOINT
import { ValidateJWToken } from "../middlewares/validateJWToken.js";


const userRouter = Router();

userRouter.get('/', UserController.getAllUsers);
userRouter.get('/:id', UserController.getUserById);
userRouter.post('/', ValidateBody(createUserSchema), UserController.createUser);
userRouter.put('/:id', ValidateBody(updateUserSchema), UserController.updateUser);
userRouter.delete('/:id', UserController.deleteUser);

userRouter.post('/register', ValidateBody(createUserSchema), UserController.registerUser);
userRouter.post('/login', UserController.loginUser);
userRouter.post('/logout', UserController.logoutUser);

//Ruta protegida para probar acceso a paginas protegidas por role > 0
userRouter.post('/protected', ValidateJWToken(), UserController.getProtectedUser);

export default userRouter;