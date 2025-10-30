import z from 'zod'

// Define un esquema para validar los datos User, que lo utiliza el middleware validateBody 
export const createUserSchema = z.object({
  name: z.string()
    .min(1, "El nombre es obligatorio"),
  username: z.string()
    .min(1, "El nombre de usuario es obligatorio"),
  email: z.email("Correo electrónico inválido"),
  password: z.string()
    .min(8, { message: "La contraseña debe tener al menos 8 caracteres" })
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).*$/,
      { message: "La contraseña debe incluir mayúscula, minúscula y un carácter especial" }
    ),
  role: z.number()
    .int("El rol debe ser un numero entero")
    .min(0, { message: "El rol debe ser 0 o mayor"})
    .optional(),
  enabled: z.boolean()
    .optional()
});

// Define un esquema para validar los datos actualizados User, que lo utiliza el middleware validateBody 
export const updateUserSchema = z.object({
  name: z.string()
    .min(1, "El nombre no puede estar vacío")
    .optional(),
  username: z.string()
    .min(1, "El nombre de usuario no puede estar vacío")
    .optional(),
  email: z.email("Correo electrónico inválido")
    .optional(),
  password: z.string()
    .min(8, { message: "La contraseña debe tener al menos 8 caracteres" })
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).*$/,
      { message: "La contraseña debe incluir mayúscula, minúscula y un carácter especial" }
    )
    .optional(),
  role: z.number()
    .int("El rol debe ser un numero entero")
    .min(0, { message: "El rol debe ser 0 o mayor"})
    .optional(),
  enabled: z.boolean()
    .optional()
});