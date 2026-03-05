// ─── Enums ────────────────────────────────────────────────────────────────────

export type ProductCategory = 'bike' | 'accessory' | 'apparel' | 'parts'

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'

// ─── Domain Models ────────────────────────────────────────────────────────────

export interface Customer {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string | null
  address: string | null
  city: string | null
  state: string | null
  zipCode: string | null
  loyaltyPoints: number
  createdAt: string
  updatedAt: string
}

export interface Product {
  id: string
  sku: string
  name: string
  description: string | null
  category: ProductCategory
  brand: string
  price: string
  stockQuantity: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface OrderItem {
  id: string
  orderId: string
  productId: string
  quantity: number
  unitPrice: string
  subtotal: string
  product?: Product
}

export interface Order {
  id: string
  customerId: string
  status: OrderStatus
  subtotal: string
  tax: string
  shippingCost: string
  totalAmount: string
  shippingAddress: string | null
  notes: string | null
  createdAt: string
  updatedAt: string
  customer?: Customer
  items?: OrderItem[]
}

// ─── Pagination ───────────────────────────────────────────────────────────────

export interface PaginationMeta {
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: PaginationMeta
}

export interface SingleResponse<T> {
  data: T
}

// ─── Request Inputs ───────────────────────────────────────────────────────────

export interface CreateCustomerInput {
  firstName: string
  lastName: string
  email: string
  phone?: string
  address?: string
  city?: string
  state?: string
  zipCode?: string
  loyaltyPoints?: number
}

export type UpdateCustomerInput = Partial<CreateCustomerInput>

export interface ListCustomersParams {
  page?: number
  limit?: number
  search?: string
}

export interface CreateProductInput {
  sku: string
  name: string
  description?: string
  category: ProductCategory
  brand: string
  price: string
  stockQuantity?: number
  isActive?: boolean
}

export type UpdateProductInput = Partial<Omit<CreateProductInput, 'sku'>>

export interface ListProductsParams {
  page?: number
  limit?: number
  category?: ProductCategory
  brand?: string
  inStock?: boolean
  search?: string
}

export interface OrderItemInput {
  productId: string
  quantity: number
}

export interface CreateOrderInput {
  customerId: string
  shippingAddress?: string
  notes?: string
  items: OrderItemInput[]
}

export interface ListOrdersParams {
  page?: number
  limit?: number
  status?: OrderStatus
  customerId?: string
}
