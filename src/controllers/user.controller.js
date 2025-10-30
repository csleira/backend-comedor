import { UserModel } from "../models/postgresql/user.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { BCRYPT_SALT_ROUNDS, JWT_SECRET_KEY } from "../config.js";
import { User } from "../entities/user.class.js";

export class UserController {

    static async getAllUsers (req, res) {

        try {
            const users = await UserModel.getAllUsers();
            if ( users ) {
                return res.status(200).json(users);
            } else {
                return res.status(404).json({ message: 'No hay Usuarios definidos'})
            }
        } catch (error) {
            console.error ('❌ Error en el controlador al buscar todos los usuarios: ', error)
            return res.status(500). json( { message: "Error interno del servidor"}) 
        }

    }

    static async getUserById (req, res) {
        const id = req.params.id;
        
        try {
            const user = await UserModel.getUserById(id)
            if(user) {
                return res.status(200).json(user);
            } else {
                return res.status(404).json({ message: "Usuario no encontrado"});
            }
        } catch (error) {
            console.error ('❌ Error en el controlador al buscar un usuario: ', error)
            return res.status(500). json( { message: "Error interno del servidor"}) 
        }
        
    }


    static async createUser (req, res) {
        const { name, username, email, password, role, enabled } = req.body;
        
        try{
            const lUserExist = await UserModel.findUser( username, email )
            if (! lUserExist) {
                const password_hash = await bcrypt.hash(password, parseInt(BCRYPT_SALT_ROUNDS));
                const user = await UserModel.createUser( name, username, email, password_hash, role, enabled);
                if(user) {
                    return res.status(200).json(user);
                } else {
                    return res.status(404).json({ message: "El usuario no se pudo ingresar"});
                }
            } else {
                return res.status(404).json({ message: "El usuario ya esta ingresado"});
            }  
        } catch (error) { 
            console.error ('❌ Error en el controlador al crear usuario: ', error)
            return res.status(500). json( { message: "Error interno del servidor"}) 
        }

    }

    static async registerUser (req, res) {
        const { name, username, email, password } = req.body;
        
        try {
            const lUserExist = await UserModel.findUser( username, email )
            if (! lUserExist) {    
                const password_hash = await bcrypt.hash(password,parseInt(BCRYPT_SALT_ROUNDS));
                const user = await UserModel.createUser( name, username, email, password_hash, 0, true);
                if(user) {
                    return res.status(200).json(user);
                } else {
                    return res.status(404).json({ message: "El usuario no se pudo registrar"});
                }
            } else {
                return res.status(404).json({ message: "El usuario ya esta registrado"});
            }
        } catch (error) {
            console.error ('❌ Error en el controlador al registrar usuario: ', error)
            return res.status(500). json( { message: "Error interno del servidor"}) 
        }

    }


    static async updateUser (req, res) {
        const id = req.params.id;
        const { name, username, email, role, enabled } = req.body;
        
        try {
            const user = await UserModel.updateUser( id, name, username, email, role, enabled );
            
            if(user) {
                return res.status(200).json(user);
            } else {
                return res.status(404).json({ message: "El usuario no se pudo actualizar"});
            }
        } catch (error) { 
            console.error ('❌ Error en el controlador al actualizar usuario: ', error)
            return res.status(500). json( { message: "Error interno del servidor"}) 
         }

    }

    static async deleteUser (req, res) {
        const id = req.params.id;
        
        try{
            const user = await UserModel.deleteUser(id);
            if(user) {
                return res.status(200).json(user);
            } else {
                return res.status(404).json({ message: "Usuario no eliminado"});
            }
        } catch (error) {
            console.error ('❌ Error en el controlador al borrar usuario: ', error)
            return res.status(500). json( { message: "Error interno del servidor"}) 
        }

    }
    // No se usa el metodo findUser y directamente se emplea el metodo loginUser, para consultar a la BD una sola vez
    // Se guarda el token_access en una COOKIE, mas seguro que el localstorage, con las siguientes caracteristicas:
    //  httpOnly: true, solo se puede acceer en el servidor
    //  secure: process.env.NODE_ENV === 'production', solo se puede acceder desde https en produccion
    //  sameSite: 'strict', se puede acceder en el mismo dominio
    //  maxAge: 1000*60*60, tiene un tiempo de validez de 1 hora, igual que el token_access
    static async loginUser (req, res) {
        const { email, password } = req.body;
        
        try {
            if (!email || !password) {
                return res.status(400).json({ message:"Correo y Contraseña son requeridos"})
            }
  
            const user = await UserModel.getUserByEmail( email );
           
            if( user ) {
                if (user.enabled) {
                    const isPasswordValid = await bcrypt.compare(password,user.password);
                    if ( isPasswordValid) {
                        // Creo un Token de Acceso
                        const access_token = jwt.sign( {id: user.id , username: user.username, role: user.role}, JWT_SECRET_KEY, { expiresIn: '1h'})
                        // Guardo el Token de Acceso en una Cookie ( solo accesible por el servidor )
                        res.cookie('access_token', access_token, { httpOnly: true, sameSite: 'lax', secure: false, path: "/", maxAge: 1000 * 60 * 60 })
                    
                        return res.status(200).json( { message: "Login correcto", access_token}) ;
                    } else {
                        return res.status(404).json( {message: "Credenciales invalidas"} );
                    }
                } else {
                    return res.status(404).json( {message: "Usuario deshabilitado"} );
                }
            } else {
                return res.status(404).json( {message: "Credenciales invalidas"} );
            }
        } catch (error) {
            console.error ('❌ Error en el controlador al loguear usuario: ', error)
            return res.status(500). json( { message: "Error interno del servidor"}) 
        }

    }

    static logoutUser (req, res) {
        res.clearCookie('access_token');
        return res.status(200).json({ message: "Sesion cerrada correctamente"})
    }


    static getProtectedUser (req, res) {

        try {
            const user = req.user; 
            if (!user) {
                return res.status(401).json({message:"Usuario no autenticado"})
            }
                    
            const {id, username, role} = user;
            if (role > 0) { 
                return res.status(200).json({ message:"Entre a una ruta protegida nivel 1", username }) 
            } else { 
                return res.status(403).send('Acceso no autorizado por Rol') 
        }} catch( error) {
                return res.status(500).json({ message: "❌ Error interno del servidor"})
        }
    }

}  // Fin de la clase