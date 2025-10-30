// Clase que nos permite crear un enrutador 
import { Router } from 'express'    
// Clase Controller del modelo MVC
import { DrinkController } from '../controllers/drink.controller.js'; 
// Middleware para validar el esquema de bebidas
import { ValidateBody } from '../middlewares/validateBody.js';
import { createDrinkSchema, updateDrinkSchema } from '../schemas/drink.schema.js';
// Middleware para validar el acceso al ENDPOINT
import { ValidateJWToken } from "../middlewares/validateJWToken.js";

const drinkRouter = Router();

drinkRouter.get('/', DrinkController.getAllDrinks);
drinkRouter.get('/:id', ValidateJWToken(), DrinkController.getDrinkById);
drinkRouter.post('/', ValidateJWToken(), ValidateBody(createDrinkSchema), DrinkController.createDrink);
drinkRouter.put('/:id', ValidateJWToken(), ValidateBody(updateDrinkSchema), DrinkController.updateDrink);
drinkRouter.delete('/:id', ValidateJWToken(), DrinkController.deleteDrink);

export default drinkRouter;