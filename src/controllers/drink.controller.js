// CLASE drinkController: Controlador para el objeto Drink ( Bebida )
// 22.11.25 se cambia el return del error por el middleware errorHandler
// 22.11.25 se agrega el metodo getPageDrinks para devolver las bebidas por pagina
// 22.22.25 se agrega el constructor para definir 2 propiedades y usar como valores por defecto
// 22.11.25 se agrega el metodo getFilteredDrink para devolver las bebias filtradas
// 22.11.25 Se agrega el manejo de la propiedad image_url
// 23.11.12 Se cambia this.defaultPage por DrinkController.defaultPage
//          Evitar el uso de "this" en controladores estáticos porque Express les borra el contexto.


import { DrinkModel } from "../models/postgresql/drink.model.js";
import {logger} from '../utils/logger.js'; // Importa la funcion logger 
import env  from '../config/environment.js'
import { Drink } from "../entities/drink.class.js";

export class DrinkController {

    static defaultPage = 1;
    static defaultLimit = 5;
    

    static async getAllDrinks (req, res, next) {

        try {
            const drinks = await DrinkModel.getAllDrinks();
            if ( drinks ) {
                return res.status(200).json(drinks) 
            } else {
                return res.status(404).json({ message: 'No hay Bebidas definidas'})
            }
        } catch (error) {
            logger.warning('⚠️ Error en el controlador al buscar todos las bebidas', {error})
            // return res.status(500). json({ message: "Error interno del servidor"}) 
            next(error); // Lo maneja el errorHander
        }

    }

   // GETPAGEDRINKS: Devuelve un objeto y recibe 2 parametros page y limit opcionales
   static async getPageDrinks (req, res, next) {

        try {
            const page = parseInt(req.query.page) || DrinkController.defaultPage;
            const limit = parseInt(req.query.limit) || DrinkController.defaultLimit;

            const drinks = await DrinkModel.getPageDrinks(page, limit);
            if ( drinks ) {
                return res.status(200).json(drinks) 
            } else {
                return res.status(404).json({ message: 'No hay Bebidas definidas'})
            }
        } catch (error) {
            logger.warning('⚠️ Error en el controlador al buscar todos las bebidas por pagina', {error})
            //return res.status(500). json({ message: "Error interno del servidor"}) 
            next(error); // Lo maneja el errorHander
        }

    }

   // GETFILTEREDDRINKS: Devuelve un objeto y recibe 4 parametros type, description, page y limit opcionales
   static async getFilteredDrinks (req, res, next) {

        try {
            const page = parseInt(req.query.page) || DrinkController.defaultPage;
            const limit = parseInt(req.query.limit) || DrinkController.defaultLimit;

            const filters = {
                brand: req.query.brand,
                description: req.query.description,
                enabled: req.query.enabled,
            }

            const drinks = await DrinkModel.getFilteredDrinks(filters, page, limit);
            if ( drinks ) {
                return res.status(200).json(drinks) 
            } else {
                return res.status(404).json({ message: 'No hay Bebidas definidas para esos criterios'})
            }
        } catch (error) {
            logger.warning('⚠️ Error en el controlador al buscar las bebidas filtradas', {error})
            //return res.status(500). json({ message: "Error interno del servidor"}) 
            next(error); // Lo maneja el errorHander
        }

    }


    static async getDrinkById (req, res, next) {
        
        try {
            const id = req.params.id;
        
            const drink = await DrinkModel.getDrinkById(id)
            if(drink) {
                return res.status(200).json(drink)
            } else {
                return res.status(404).json({ message: "bebida no encontrada"});
            }
        } catch (error) {
            logger.warning('⚠️ Error en el controlador al buscar una bebida', {error})
            // return res.status(500). json( { message: "Error interno del servidor"}) 
            next(error); // Lo maneja el errorHander
        }
        
    }

    static async createDrink (req, res, next) {
        
        try{
            const { description, brand, size, type, enabled } = req.body;
            const image_url = req.file ? `${env.files.uploadPathImage}/${req.file.filename}` : null;
        
            const drink = await DrinkModel.createDrink( description, brand, size, type, image_url, enabled);
            
            if(!drink) {
                return res.status(404).json({ message: "La bebida no se pudo ingresar"});
            }
            
            return res.status(200).json(drink)
  
        } catch (error) { 
            logger.warning('⚠️ Error en el controlador al crear bebida', {error})
            // return res.status(500). json( { message: "Error interno del servidor"}) 
            next(error); // Lo maneja el errorHander
        }

    }


    static async updateDrink (req, res, next) {
        
        try {
            const id = req.params.id;
            const { description, brand, size, type, enabled } = req.body;
            const image_url = req.file ? `${env.files.uploadURLImages}/${req.file.filename}` : null;
        
            const drink = await DrinkModel.updateDrink( id, description, brand, size, type, image_url, enabled );
            
            if( !drink) {
                return res.status(404).json({ message: "La bebida no se pudo actualizar"});
            }
            
            return res.status(200).json(drink);
      
        } catch (error) { 
            logger.warning('⚠️ Error en el controlador al actualizar bebida', {error})
            // return res.status(500). json( { message: "Error interno del servidor"}) 
            next(error); // Lo maneja el errorHander
         }

    }

    static async deleteDrink (req, res, next) {
        
        try{
            const id = req.params.id;

            const drink = await DrinkModel.deleteDrink(id);
            if(!drink) {
                return res.status(404).json({ message: "Bebida no eliminada"});
            }
            
            return res.status(200).json(drink);
     
        } catch (error) {
            logger.warning('⚠️ Error en el controlador al borrar bebida', {error})
            //return res.status(500). json( { message: "Error interno del servidor"}) 
            next(error); // Lo maneja el errorHander
        }
    }


}  // Fin de la clase