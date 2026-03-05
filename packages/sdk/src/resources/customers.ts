import type { HttpClient } from '../client.js'
import type {
  Customer,
  CreateCustomerInput,
  UpdateCustomerInput,
  ListCustomersParams,
  PaginatedResponse,
  SingleResponse,
  Order,
} from '../types.js'

export class CustomersResource {
  constructor(private readonly http: HttpClient) {}

  list(params?: ListCustomersParams): Promise<PaginatedResponse<Customer>> {
    return this.http.get('/customers', params as Record<string, string | number | boolean | undefined>)
  }

  get(id: string): Promise<SingleResponse<Customer>> {
    return this.http.get(`/customers/${id}`)
  }

  getOrders(id: string): Promise<SingleResponse<Order[]>> {
    return this.http.get(`/customers/${id}/orders`)
  }

  create(input: CreateCustomerInput): Promise<SingleResponse<Customer>> {
    return this.http.post('/customers', input)
  }

  update(id: string, input: UpdateCustomerInput): Promise<SingleResponse<Customer>> {
    return this.http.put(`/customers/${id}`, input)
  }

  delete(id: string): Promise<SingleResponse<Customer>> {
    return this.http.delete(`/customers/${id}`)
  }
}
