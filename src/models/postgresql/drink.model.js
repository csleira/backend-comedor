// CLASE drinkModel: Modelo para el objeto Drink ( Bebida )
// 22.11.25 se cambia el return del error por el middleware errorHandler.
// 22.11.25 se agrega el metodo getPageDrinks para devolver las bebidas por pagina.
// 22.11.25 se agrega el metodo getFilteredDrink para devolver las bebias filtradas.
// 22.11.25 se agrega el metodo _buildSQLwhere protegido por convencion (_), 
//          NO es privado(#) porque se llama desde una metodo estatico.
// 22.11.25 Se agrega el manejo de la propiedad image_url

import { dbPool } from "../../database/postgresql.js";
import {logger} from '../../utils/logger.js'; // Importa la funcion logger 
import { v4 as uuidv4 } from 'uuid';  // Dependencia UUID v4 para ID

export class DrinkModel {

    static _buildSQLwhere( filters ) {
        // se usa el where 1=1 para poder agregar mas filtros por codigo y si no hay ninguna condicion 
        // pasada por parametros con esta linea, se procesa todo
        const values = [];      
        let where = 'WHERE 1=1'; 
        let index = 1;

        // Agrega filtro por marca
        if (filters.brand) {      
            where +=  ` AND brand ILIKE $${index}`; // ILIKE = case-insensitive
            values.push(`%${filters.brand}%`);      // comodines antes y después
            index ++;
        }

        // Agrega filtro por descripcion
        if (filters.description) {
            where += ` AND description ILIKE $${index}`; // ILIKE = case-insensitive
            values.push(`%${filters.description}%`);     // comodines antes y después
            index++;
        }

        // Agrega filtro por habilitado
        if (filters.enabled !== undefined) {    // puede ser falso
            where += ` AND enabled = $${index}`; 
            values.push(filters.enabled);    
            index++;
        }

        return { where, values };

    }


    static getAllDrinks = async () => {

        try {
            const result = await dbPool.query("SELECT * FROM drinks ORDER BY id ASC");
            const resultCount = await dbPool.query("SELECT COUNT(*) FROM drinks");
            return {
                data: result.rows,
                total: parseInt(resultCount.rows[0].count), 
                // El driver pg por defecto convierte todos los valores tipo NUMERIC e INTEGER a strings,
                // para evitar problemas de precisión en números muy grandes.
            }
        } catch (error ) {
            logger.warning('⚠️ Error en el modelo al buscar bebidas ', {error})
            throw error;
        }		
    }

   // GETPAGEDRINKS: Devuelve un objeto con 6 propiedades y recibe 2 parametros page y limit
   // data, devuelve los registros obtenidos segun los argumentos page y limit
   // total, devuelve la cantidad de registros totales
   // page, la pagina pedida
   // limit, la cantidad de registros x pagina pedidos
   // nextpage, la pagina siguiente, si no hay entonces null
   // prevpage, la pagina anterior, si no hay entonces null
    static getPageDrinks = async(page, limit) => {

        try{
            const offset = (page-1) * limit;

            const result = await dbPool.query("SELECT * FROM drinks ORDER BY id ASC LIMIT $1 OFFSET $2", [limit, offset]);
            const resultCount = await dbPool.query("SELECT COUNT(*) FROM drinks");

            return {
                data: result.rows,
                total: parseInt(resultCount.rows[0].count), 
                page,
                limit,
                nextPage: page * limit < resultCount.rows[0].count ? page + 1 : null,
                prevPage: page > 1 ? page - 1 : null,
            }
        } catch (error ) {
            logger.warning('⚠️ Error en el modelo al buscar bebidas por pagina ', {error})
            throw error;
        }		
    }

   // GETFILTEREDDRINKS: Devuelve un objeto con 6 propiedades y recibe 3 parametros filters, page y limit
   // data, devuelve los registros obtenidos segun los argumentos page y limit
   // total, devuelve la cantidad de registros totales
   // page, la pagina pedida
   // limit, la cantidad de registros x pagina pedidos
   // nextpage, la pagina siguiente, si no hay entonces null
   // prevpage, la pagina anterior, si no hay entonces null
    static getFilteredDrinks = async(filters, page, limit) => {

        try{
            const offset = (page -1) * limit;

            // Armar el where de la consulta y los valores segun los filtros en un metodo local
            const { where, values } = this._buildSQLwhere(filters);
            
            const result = await dbPool.query( `SELECT * FROM drinks ${where} ORDER BY id ASC LIMIT $${values.length + 1} OFFSET $${values.length + 2}`, [...values, limit, offset] );
            const resultCount = await dbPool.query(`SELECT COUNT(*) FROM drinks ${where}`,values);

            return {
                data: result.rows,
                total: parseInt(resultCount.rows[0].count), 
                page,
                limit,
                nextPage: page * limit < resultCount.rows[0].count ? page + 1 : null,
                prevPage: page > 1 ? page - 1 : null,
            }
        } catch (error ) {
            logger.warning('⚠️ Error en el modelo al buscar bebidas por pagina ', {error})
            throw error;
        }		
    }


    static getDrinkById = async(id) => {

        try {
            const result = await dbPool.query('SELECT id, description, brand, size, type, image_url, enabled, created_at, updated_at FROM drinks WHERE id = $1', [id]);

            if(result.rowCount > 0) {
            return result.rows[0];
            } else {
                return null;
            }
        } catch (error) {
            logger.warning('⚠️ Error en el modelo al buscar una  bebida por Id', {error})
            throw error; 
        }
    }


    static createDrink = async(description, brand, size, type, image_url, enabled ) => {

        try {
            const id = uuidv4();
                
            const result = await dbPool.query(
                    "INSERT INTO drinks (id, description, brand, size, type, image_url, enabled) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *",
                    [id, description, brand, size, type, image_url, enabled]
                );
            if (result.rowCount > 0) {
                return result.rows[0]
            } else {
            return null;
            }
        } catch (error) {
            logger.warning('⚠️ Error en el modelo al crear bebida', {error})
            throw error;
        }
    }

    static updateDrink = async (id, description, brand, size, type, image_url, enabled) => {

        try {

            const result = await dbPool.query(
            "UPDATE drinks SET description = $1, brand = $2, size = $3, type = $4, image_url = $5, enabled = $6, updated_at = NOW() WHERE id = $7 RETURNING *", 
                [description, brand, size, type, image_url, enabled, id] );

            if (result.rowCount > 0) {
                return result.rows[0];
            } else {
                return null;
            }
        } catch (error) {
            logger.warning('⚠️ Error en el modelo al actualizar bebida', {error})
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
            logger.warning('⚠️ Error en el modelo al borrar bebida', {error})
            throw error;
	    }
    }

}  // Fin de la clase  

