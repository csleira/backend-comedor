import { Router } from 'express';
import authRoutes from './auth.routes.js';
import userRoutes from './user.routes.js';
import drinkRoutes from './drink.routes.js';

const indexRouter = Router();

indexRouter.use('/auth', authRoutes);       //Todos los recursos que sean User se indentifican con /auth
indexRouter.use('/users', userRoutes);      //Todos los recursos que sean User se indentifican con /users
indexRouter.use('/drinks', drinkRoutes);    //Todos los recursos que sean Drinks se indentifican con /drinks

export default indexRouter;

