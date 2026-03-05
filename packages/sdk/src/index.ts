import { HttpClient, type BikeStoreClientOptions } from './client.js'
import { CustomersResource } from './resources/customers.js'
import { ProductsResource } from './resources/products.js'
import { OrdersResource } from './resources/orders.js'

export { BikeStoreError } from './client.js'
export type { BikeStoreClientOptions } from './client.js'
export * from './types.js'

/**
 * Client for the Bike Store REST API.
 *
 * @example
 * ```ts
 * import { BikeStoreClient } from '@bike-store/sdk'
 *
 * const client = new BikeStoreClient({ baseUrl: 'http://localhost:3000' })
 *
 * // List customers
 * const { data, meta } = await client.customers.list({ page: 1, limit: 20 })
 *
 * // Create an order
 * const order = await client.orders.create({
 *   customerId: 'uuid-here',
 *   items: [{ productId: 'uuid-here', quantity: 1 }],
 * })
 *
 * // Advance order status
 * await client.orders.updateStatus(order.data.id, 'confirmed')
 * ```
 */
export class BikeStoreClient {
  readonly customers: CustomersResource
  readonly products: ProductsResource
  readonly orders: OrdersResource

  constructor(options: BikeStoreClientOptions) {
    const http = new HttpClient(options)
    this.customers = new CustomersResource(http)
    this.products = new ProductsResource(http)
    this.orders = new OrdersResource(http)
  }
}
