import { DrinkModel } from "../models/postgresql/drink.model.js";
import { Drink } from "../entities/drink.class.js";

export class DrinkController {

    static async getAllDrinks (req, res) {

        try {
            const drinks = await DrinkModel.getAllDrinks();
            if ( drinks ) {
                return res.status(200).json(drinks) 
            } else {
                return res.status(404).json({ message: 'No hay Bebidas definidas'})
            }
        } catch (error) {
            console.error ('Error en el controlador al buscar todos las bebidas: ', error)
            return res.status(500). json({ message: "Error interno del servidor"}) 
        }

    }

    static async getDrinkById (req, res) {
        const id = req.params.id;
        
        try {
            const drink = await DrinkModel.getDrinkById(id)
            if(drink) {
                return res.status(200).json(drink)
            } else {
                return res.status(404).json({ message: "bebida no encontrada"});
            }
        } catch (error) {
            console.error ('Error en el controlador al buscar una bebida: ', error)
            return res.status(500). json( { message: "Error interno del servidor"}) 
        }
        
    }

    static async createDrink (req, res) {
        const { description, brand, size, type, enabled } = req.body;
        
        try{
            const drink = await DrinkModel.createDrink( description, brand, size, type, enabled);
            if(drink) {
               return res.status(200).json(drink)
            } else {
               return res.status(404).json({ message: "La bebida no se pudo ingresar"});
            }
        } catch (error) { 
            console.error ('Error en el controlador al crear bebida: ', error)
            return res.status(500). json( { message: "Error interno del servidor"}) 
        }

    }


    static async updateDrink (req, res) {
        const id = req.params.id;
        const { description, brand, size, type, enabled } = req.body;
        
        try {
            const drink = await DrinkModel.updateDrink( id, description, brand, size, type, enabled );
            
            if(drink) {
                return res.status(200).json(drink);
            } else {
                return res.status(404).json({ message: "La bebida no se pudo actualizar"});
            }
        } catch (error) { 
            console.error ('Error en el controlador al actualizar bebida: ', error)
            return res.status(500). json( { message: "Error interno del servidor"}) 
         }

    }

    static async deleteDrink (req, res) {
        const id = req.params.id;
        
        try{
            const drink = await DrinkModel.deleteDrink(id);
            if(drink) {
                return res.status(200).json(drink);
            } else {
                return res.status(404).json({ message: "Bebida no eliminada"});
            }
        } catch (error) {
            console.error ('Error en el controlador al borrar bebida: ', error)
            return res.status(500). json( { message: "Error interno del servidor"}) 
        }
    }


}  // Fin de la clase