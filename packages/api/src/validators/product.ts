import { z } from 'zod'

export const productCategoryValues = ['bike', 'accessory', 'apparel', 'parts'] as const

export const createProductSchema = z.object({
  sku: z.string().min(1).max(50),
  name: z.string().min(1).max(255),
  description: z.string().optional(),
  category: z.enum(productCategoryValues),
  brand: z.string().min(1).max(100),
  price: z.string().regex(/^\d+(\.\d{1,2})?$/, 'Price must be a valid decimal'),
  stockQuantity: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
})

export const updateProductSchema = createProductSchema.partial().omit({ sku: true })

export const productQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  category: z.enum(productCategoryValues).optional(),
  brand: z.string().optional(),
  inStock: z.enum(['true', 'false']).optional(),
  search: z.string().optional(),
})

export type CreateProductInput = z.infer<typeof createProductSchema>
export type UpdateProductInput = z.infer<typeof updateProductSchema>
export type ProductQuery = z.infer<typeof productQuerySchema>
