import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { HTTPException } from 'hono/http-exception'
import { eq, and, sql } from 'drizzle-orm'
import { db } from '../db/client.js'
import { orders, orderItems, products, customers } from '../db/schema.js'
import {
  createOrderSchema,
  updateOrderStatusSchema,
  orderQuerySchema,
  STATUS_TRANSITIONS,
} from '../validators/order.js'

export const ordersRouter = new Hono()

// GET /orders
ordersRouter.get('/', zValidator('query', orderQuerySchema), async (c) => {
  const { page, limit, status, customerId } = c.req.valid('query')
  const offset = (page - 1) * limit

  const conditions: ReturnType<typeof eq>[] = []
  if (status) conditions.push(eq(orders.status, status))
  if (customerId) conditions.push(eq(orders.customerId, customerId))

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined

  const [rows, [countRow]] = await Promise.all([
    db.query.orders.findMany({
      where: whereClause,
      with: { customer: true, items: { with: { product: true } } },
      orderBy: (o, { desc }) => [desc(o.createdAt)],
      limit,
      offset,
    }),
    db.select({ count: sql<number>`count(*)::int` }).from(orders).where(whereClause),
  ])

  return c.json({
    data: rows,
    meta: {
      total: countRow?.count ?? 0,
      page,
      limit,
      totalPages: Math.ceil((countRow?.count ?? 0) / limit),
    },
  })
})

// GET /orders/:id
ordersRouter.get('/:id', async (c) => {
  const id = c.req.param('id')

  const order = await db.query.orders.findFirst({
    where: eq(orders.id, id),
    with: { customer: true, items: { with: { product: true } } },
  })

  if (!order) throw new HTTPException(404, { message: 'Order not found' })

  return c.json({ data: order })
})

// GET /orders/:id/items
ordersRouter.get('/:id/items', async (c) => {
  const id = c.req.param('id')

  const [order] = await db.select({ id: orders.id }).from(orders).where(eq(orders.id, id)).limit(1)
  if (!order) throw new HTTPException(404, { message: 'Order not found' })

  const items = await db.query.orderItems.findMany({
    where: eq(orderItems.orderId, id),
    with: { product: true },
  })

  return c.json({ data: items })
})

// POST /orders
ordersRouter.post('/', zValidator('json', createOrderSchema), async (c) => {
  const input = c.req.valid('json')

  // Verify customer exists
  const [customer] = await db
    .select({ id: customers.id })
    .from(customers)
    .where(eq(customers.id, input.customerId))
    .limit(1)

  if (!customer) throw new HTTPException(404, { message: 'Customer not found' })

  // Fetch and validate all products
  const productIds = [...new Set(input.items.map((i) => i.productId))]
  const foundProducts = await db
    .select()
    .from(products)
    .where(sql`${products.id} = ANY(${productIds}::uuid[])`)

  const productMap = new Map(foundProducts.map((p) => [p.id, p]))

  for (const item of input.items) {
    const product = productMap.get(item.productId)
    if (!product) {
      throw new HTTPException(404, { message: `Product ${item.productId} not found` })
    }
    if (!product.isActive) {
      throw new HTTPException(400, { message: `Product "${product.name}" is no longer available` })
    }
    if (product.stockQuantity < item.quantity) {
      throw new HTTPException(400, {
        message: `Insufficient stock for "${product.name}". Available: ${product.stockQuantity}, requested: ${item.quantity}`,
      })
    }
  }

  // Calculate totals
  let subtotal = 0
  const lineItems = input.items.map((item) => {
    const product = productMap.get(item.productId)!
    const unitPrice = parseFloat(product.price)
    const lineSubtotal = unitPrice * item.quantity
    subtotal += lineSubtotal
    return {
      productId: item.productId,
      quantity: item.quantity,
      unitPrice: unitPrice.toFixed(2),
      subtotal: lineSubtotal.toFixed(2),
    }
  })

  const tax = parseFloat((subtotal * 0.08).toFixed(2))
  const shippingCost = subtotal > 500 ? 0 : 19.99
  const totalAmount = parseFloat((subtotal + tax + shippingCost).toFixed(2))

  // Insert order + items + decrement stock in a transaction
  const result = await db.transaction(async (tx) => {
    const [order] = await tx
      .insert(orders)
      .values({
        customerId: input.customerId,
        status: 'pending',
        subtotal: subtotal.toFixed(2),
        tax: tax.toFixed(2),
        shippingCost: shippingCost.toFixed(2),
        totalAmount: totalAmount.toFixed(2),
        shippingAddress: input.shippingAddress,
        notes: input.notes,
      })
      .returning()

    if (!order) throw new Error('Failed to create order')

    await tx.insert(orderItems).values(lineItems.map((li) => ({ ...li, orderId: order.id })))

    // Decrement stock quantities
    for (const item of input.items) {
      await tx
        .update(products)
        .set({ stockQuantity: sql`${products.stockQuantity} - ${item.quantity}` })
        .where(eq(products.id, item.productId))
    }

    return order
  })

  const created = await db.query.orders.findFirst({
    where: eq(orders.id, result.id),
    with: { customer: true, items: { with: { product: true } } },
  })

  return c.json({ data: created }, 201)
})

// PUT /orders/:id/status
ordersRouter.put('/:id/status', zValidator('json', updateOrderStatusSchema), async (c) => {
  const id = c.req.param('id')
  const { status: newStatus } = c.req.valid('json')

  const [order] = await db.select().from(orders).where(eq(orders.id, id)).limit(1)
  if (!order) throw new HTTPException(404, { message: 'Order not found' })

  const allowed = STATUS_TRANSITIONS[order.status] ?? []
  if (!allowed.includes(newStatus)) {
    throw new HTTPException(400, {
      message: `Cannot transition order from "${order.status}" to "${newStatus}". Allowed: ${allowed.join(', ') || 'none'}`,
    })
  }

  const [updated] = await db
    .update(orders)
    .set({ status: newStatus, updatedAt: new Date() })
    .where(eq(orders.id, id))
    .returning()

  return c.json({ data: updated })
})
