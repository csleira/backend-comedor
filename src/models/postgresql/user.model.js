import { dbPool } from "../../database/postgresql.js";
import {logger} from '../../utils/logger.js'; // Importa la funcion logger 
import { v4 as uuidv4 } from 'uuid';  // Dependencia UUID v4 para ID

export class UserModel {

    // Metodo GETALLUSERS() => devuelve todos los registros de users 
    static getAllUsers = async () => {
        try {
            const result = await dbPool.query("SELECT id, name, username, email, role, enabled, created_at, updated_at FROM users ORDER BY username ASC");
            return result.rows;
        } catch (error ) {
            logger.warning('⚠️ Error en el modelo al buscar usuarios: ', { error })
        throw error;
        }		
    }

    // Metodo GETUSERBYID(id ) => devuelve el registro con ese id o vacio si no lo encuentra
    static getUserById = async(id) => {
        try {
            const result = await dbPool.query('SELECT id, name, username, email, role, enabled, created_at, updated_at FROM users WHERE id = $1', [id]);

            if(result.rowCount > 0) {
            return result.rows[0];
            } else {
                return null;
            }
        } catch (error) {
            logger.warning('⚠️ Error en el modelo al buscar un usuario por Id: ', { error })
          throw error;
        }
    }

    // Metodo GETUSERBYEMAIL( email ) => devuelve el registro con ese email o vacio si no lo encuentra
    static getUserByEmail = async(email) => {
        try {
            const result = await dbPool.query('SELECT id, name, username, password, email, role, enabled, created_at, updated_at FROM users WHERE email = $1', [email]);

            if(result.rowCount > 0) {
            return result.rows[0];
            } else {
                return null;
            }
        } catch (error) {
            logger.warning('⚠️ Error en el modelo al buscar un usuario por el correo: ', { error })
            throw error;
        }
    }
    //Metodo CREATEUSER(name, username, email, password_hash, role, enabled) => devuelve el registro creado o vacio sino puede agregarlo
    static createUser = async(name, username, email, password_hash, role, enabled ) => {
        try {
            const id = uuidv4();
                
            const result = await dbPool.query(
                    "INSERT INTO users (id, name, username, email, password, role, enabled) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id, name, username, email, role, enabled, created_at, updated_at",
                    [id, name, username, email, password_hash, role, enabled]
                );
            if (result.rowCount > 0) {
                return result.rows[0]
            } else {
            return null;
            }
        } catch (error) {
            logger.warning('⚠️ Error en el modelo al crear usuario: ', {error})
            throw error;
        }
    }

    // Metodo UPDATE(id, name, username, email, role, enabled ) => devuelve el registro modificado o vacio sino puede modificarlo
    static updateUser = async (id, name, username, email, role, enabled) => {
        try {

            const result = await dbPool.query(
            "UPDATE users SET name = $1, username = $2, email = $3, role = $4, enabled = $5, updated_at = NOW() WHERE id = $6 RETURNING id, name, username, email, role, enabled, created_at, updated_at", 
                [name, username, email, role, enabled, id] );

            if (result.rowCount > 0) {
                return result.rows[0];
            } else {
                return null;
            }
        } catch (error) {
            logger.warning('⚠️ Error en el modelo al actualizar usuario: ', {error})
            throw error;
        }	
    }

    // Para la opcion delete, usamos la variable rowCount de result, que no indica cuantos registros borro
    // RETURNING *, devuelve en Postgres todos los datos eliminados en la variable rows

    // Metodo DELETEUSER(id) => devuelve el registro eliminado o vacio si no puede eliminarlo
    static deleteUser = async(id) => {
        try {
        	const result = await dbPool.query("DELETE FROM users WHERE id = $1 RETURNING id, name, username, email, role, enabled, created_at, updated_at", [id]);
        
	        if(result.rowCount > 0) {
                return result.rows[0];
            } else {
        	    return null;
            } 
        } catch (error) {
            logger.warning('⚠️ Error en el modelo al borrar usuario: ', {error})
            throw error;
	    }
    }

    // Metodo FINDUSER(username,email) => devuelve TRUE, si encuentra un registro con ese username o ese email, ambas campos son unicos
    static findUser = async ( username, email) => {
        try {
            const result = await dbPool.query('SELECT * FROM users WHERE username = $1 OR email = $2', [username,email]);

            if(result.rowCount > 0) {
                return true;
            } else {
                return false;
            }
        } catch (error) {
            logger.warning('⚠️ Error en el modelo al buscar usuario y correo: ', {error})
            throw error;
        }
    }


    // Metodo LOGINUSER(username,email) => devuelve el usuario y  sino lo encuentra devuelve []
    static loginUser = async ( username, email) => {
        try {
            const result = await dbPool.query('SELECT id, name, username, email, role, enabled, created_at, updated_at FROM users WHERE username = $1 OR email = $2', [username,email]);

            if (result.rowCount > 0) {
                return result.rows[0];
            } else {
                return null;
            }
        } catch (error) {
            logger.warning('⚠️ Error en el modelo al loguear usuario: ', {error})
            throw error;
        }
    }

}  

