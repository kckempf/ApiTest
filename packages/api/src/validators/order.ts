import { z } from 'zod'

export const orderStatusValues = [
  'pending',
  'confirmed',
  'processing',
  'shipped',
  'delivered',
  'cancelled',
] as const

// Valid status transitions
export const STATUS_TRANSITIONS: Record<string, readonly string[]> = {
  pending: ['confirmed', 'cancelled'],
  confirmed: ['processing', 'cancelled'],
  processing: ['shipped', 'cancelled'],
  shipped: ['delivered'],
  delivered: [],
  cancelled: [],
}

export const orderItemInputSchema = z.object({
  productId: z.string().uuid(),
  quantity: z.number().int().min(1),
})

export const createOrderSchema = z.object({
  customerId: z.string().uuid(),
  shippingAddress: z.string().max(500).optional(),
  notes: z.string().max(1000).optional(),
  items: z.array(orderItemInputSchema).min(1),
})

export const updateOrderStatusSchema = z.object({
  status: z.enum(orderStatusValues),
})

export const orderQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  status: z.enum(orderStatusValues).optional(),
  customerId: z.string().uuid().optional(),
})

export type CreateOrderInput = z.infer<typeof createOrderSchema>
export type UpdateOrderStatusInput = z.infer<typeof updateOrderStatusSchema>
export type OrderQuery = z.infer<typeof orderQuerySchema>
