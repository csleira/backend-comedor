import z from 'zod';

// Define un esquema para validar los datos Drink, que lo utiliza el middleware validateBody 
export const createDrinkSchema = z.object({
  description: z.string()
    .min(1, "La descripcion es obligatoria"),
  brand: z.string()
    .min(1, "La marca es obligatoria"),
  size: z.string()
    .min(1, "El tamaño es obligatorio"),
  type: z.string()
    .min(1, "El tipo es obligatorio"),
  enabled: z.boolean()
    .optional()
});

// Define un esquema para validar los datos actualizados User, que lo utiliza el middleware validateBody 
export const updateDrinkSchema = z.object({
  description: z.string()
    .min(1, "La descripcion es obligatoria")
    .optional(),
  brand: z.string()
    .min(1, "La marca es obligatoria")
    .optional(),
  size: z.string()
    .min(1, "El tamaño es obligatorio")
    .optional(),
  type: z.string()
    .min(1, "El tipo es obligatorio")
    .optional(),
  enabled: z.boolean()
    .optional()
});