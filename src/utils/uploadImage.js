// Multer: Midleware de librerias externas, devuelve un objeto que fabrica middlewares.
// En esta caso uploadImage no es un middleware, pero si uploadlImage.single("Image") ó uploadImage.array("fotos") o upload.fields([...])
// Agrega el objeto req.file con datos del archivo subido para que lo procese en controlador.
/* Ejemplo
{
  fieldname: "image",
  originalname: "foto.png",
  filename: "1713456789123-foto.png",
  path: "uploads/images/1713456789123-foto.png",
  mimetype: "image/png",
  size: 38512
}
*/
// 23.11.25 se cambia el destino, tomando la ruta de la peticion para guardar la imagen

import multer from "multer";
import fs from "fs";
import path from "path";
import env from "../config/environment.js"; // importa la variable de entorno


// Storage: carpeta y nombre de archivo
const storage = multer.diskStorage({

  destination: (req, file, cb) => {

    // Tomo la ruta del request para usar como carpeta segun la entidad si se usa router
    const entityFolderImage = req.baseUrl ? req.baseUrl.replace("/", "") : 'others' // "drinks" o "food"

    // Defino el path tomando la variable de entorno y el folder de la entidad
    const uploadPath = path.join(env.files.uploadDirImages, entityFolderImage);

    // Crear carpeta si no existe
    if (!fs.existsSync(uploadPath)) {
        fs.mkdirSync(uploadPath, { recursive: true });
    }

    cb(null, uploadPath);

  },
 
  filename: (req, file, cb) => { 
    cb(null, Date.now() + "-" + file.originalname);
  }
});

// fileFilter: validar el tipo de archivo
const fileFilter = (req, file, cb) => {
  const allowed = ["image/jpeg", "image/png", "image/webp"];

  if (!allowed.includes(file.mimetype)) {
    return cb(new Error("Solo se permiten imágenes JPEG, PNG o WebP"));
  }

  cb(null, true); // Aceptar el archivo
};

export const uploadImage = multer({ storage, fileFilter });
