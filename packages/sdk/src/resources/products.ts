import type { HttpClient } from '../client.js'
import type {
  Product,
  CreateProductInput,
  UpdateProductInput,
  ListProductsParams,
  PaginatedResponse,
  SingleResponse,
} from '../types.js'

export class ProductsResource {
  constructor(private readonly http: HttpClient) {}

  list(params?: ListProductsParams): Promise<PaginatedResponse<Product>> {
    const mapped: Record<string, string | number | boolean | undefined> = {}
    if (params) {
      if (params.page !== undefined) mapped['page'] = params.page
      if (params.limit !== undefined) mapped['limit'] = params.limit
      if (params.category !== undefined) mapped['category'] = params.category
      if (params.brand !== undefined) mapped['brand'] = params.brand
      if (params.inStock !== undefined) mapped['inStock'] = String(params.inStock)
      if (params.search !== undefined) mapped['search'] = params.search
    }
    return this.http.get('/products', mapped)
  }

  get(id: string): Promise<SingleResponse<Product>> {
    return this.http.get(`/products/${id}`)
  }

  create(input: CreateProductInput): Promise<SingleResponse<Product>> {
    return this.http.post('/products', input)
  }

  update(id: string, input: UpdateProductInput): Promise<SingleResponse<Product>> {
    return this.http.put(`/products/${id}`, input)
  }

  /** Soft-deletes the product (sets isActive = false) */
  delete(id: string): Promise<SingleResponse<Product>> {
    return this.http.delete(`/products/${id}`)
  }
}
