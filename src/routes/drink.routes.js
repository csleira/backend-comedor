// Clase que nos permite crear un enrutador 
import { Router } from 'express'    
// Clase Controller del modelo MVC
import { DrinkController } from '../controllers/drink.controller.js'; 
// Middleware para validar el esquema de bebidas
import { ValidateBody } from '../middlewares/validateBody.js';
import { createDrinkSchema, updateDrinkSchema } from '../schemas/drink.schema.js';
// Middleware para validar el acceso al ENDPOINT
import { ValidateJWToken } from "../middlewares/validateJWToken.js";
// Middelware para subir imagenes al servidor
import { uploadImage} from '../utils/uploadImage.js';

const drinkRouter = Router();

drinkRouter.get('/', DrinkController.getAllDrinks);
drinkRouter.get('/page', DrinkController.getPageDrinks);
drinkRouter.get('/filter',DrinkController.getFilteredDrinks);
drinkRouter.get('/:id', ValidateJWToken(), DrinkController.getDrinkById);
drinkRouter.post('/', ValidateJWToken(), uploadImage.single("image"), ValidateBody(createDrinkSchema), DrinkController.createDrink);
drinkRouter.put('/:id', ValidateJWToken(), uploadImage.single("image"), ValidateBody(updateDrinkSchema), DrinkController.updateDrink);
drinkRouter.delete('/:id', ValidateJWToken(), DrinkController.deleteDrink);

export default drinkRouter;