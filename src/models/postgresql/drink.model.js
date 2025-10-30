import { dbPool } from "../../db.js";
import { v4 as uuidv4 } from 'uuid';  // Dependencia UUID v4 para ID

export class DrinkModel {

    static getAllDrinks = async () => {
        try {
            const result = await dbPool.query("SELECT * FROM drinks ORDER BY id ASC");
            return result.rows;
        } catch (error ) {
            console.error ('❌ Error en el modelo al buscar bebidas: ', error)
            throw error;
        }		
    }


    static getDrinkById = async(id) => {
        try {
            const result = await dbPool.query('SELECT id, description, brand, size, type, enabled, created_at, updated_at FROM drinks WHERE id = $1', [id]);

            if(result.rowCount > 0) {
            return result.rows[0];
            } else {
                return null;
            }
        } catch (error) {
            console.error ('❌ Error en el modelo al buscar una  bebida por Id: ', error)
            throw error; 
        }
    }


    static createDrink = async(description, brand, size, type, enabled ) => {
        try {
            const id = uuidv4();
                
            const result = await dbPool.query(
                    "INSERT INTO drinks (id, description, brand, size, type, enabled) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
                    [id, description, brand, size, type, enabled]
                );
            if (result.rowCount > 0) {
                return result.rows[0]
            } else {
            return null;
            }
        } catch (error) {
            console.error ('❌ Error en el modelo al crear bebida: ', error)
            throw error;
        }
    }

    static updateDrink = async (id, description, brand, size, type, enabled) => {
        try {

            const result = await dbPool.query(
            "UPDATE drinks SET description = $1, brand = $2, size = $3, type = $4, enabled = $5, updated_at = NOW() WHERE id = $6 RETURNING *", 
                [description, brand, size, type, enabled, id] );

            if (result.rowCount > 0) {
                return result.rows[0];
            } else {
                return null;
            }
        } catch (error) {
            console.error ('❌ Error en el modelo al actualizar bebida: ', error)
            throw error;
        }	
    }

    static deleteDrink = async(id) => {
        try {
        	const result = await dbPool.query("DELETE FROM drinks WHERE id = $1 RETURNING *", [id]);
        
	        if(result.rowCount > 0) {
                return result.rows[0];
            } else {
        	    return null;
            } 
        } catch (error) {
            console.error ('❌ Error en el modelo al borrar bebida: ', error)
            throw error;
	    }
    }


}  // Fin de la clase  

