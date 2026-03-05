import type { HttpClient } from '../client.js'
import type {
  Order,
  OrderItem,
  OrderStatus,
  CreateOrderInput,
  ListOrdersParams,
  PaginatedResponse,
  SingleResponse,
} from '../types.js'

export class OrdersResource {
  constructor(private readonly http: HttpClient) {}

  list(params?: ListOrdersParams): Promise<PaginatedResponse<Order>> {
    return this.http.get('/orders', params as Record<string, string | number | boolean | undefined>)
  }

  get(id: string): Promise<SingleResponse<Order>> {
    return this.http.get(`/orders/${id}`)
  }

  getItems(id: string): Promise<SingleResponse<OrderItem[]>> {
    return this.http.get(`/orders/${id}/items`)
  }

  create(input: CreateOrderInput): Promise<SingleResponse<Order>> {
    return this.http.post('/orders', input)
  }

  updateStatus(id: string, status: OrderStatus): Promise<SingleResponse<Order>> {
    return this.http.put(`/orders/${id}/status`, { status })
  }
}
