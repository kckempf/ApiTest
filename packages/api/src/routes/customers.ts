import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { HTTPException } from 'hono/http-exception'
import { eq, or, ilike, sql } from 'drizzle-orm'
import { db } from '../db/client.js'
import { customers, orders } from '../db/schema.js'
import {
  createCustomerSchema,
  updateCustomerSchema,
  customerQuerySchema,
} from '../validators/customer.js'

export const customersRouter = new Hono()

// GET /customers
customersRouter.get('/', zValidator('query', customerQuerySchema), async (c) => {
  const { page, limit, search } = c.req.valid('query')
  const offset = (page - 1) * limit

  const conditions = search
    ? [
        ilike(customers.firstName, `%${search}%`),
        ilike(customers.lastName, `%${search}%`),
        ilike(customers.email, `%${search}%`),
      ]
    : []

  const whereClause = conditions.length > 0 ? or(...conditions) : undefined

  const [rows, [countRow]] = await Promise.all([
    db
      .select()
      .from(customers)
      .where(whereClause)
      .orderBy(customers.lastName, customers.firstName)
      .limit(limit)
      .offset(offset),
    db
      .select({ count: sql<number>`count(*)::int` })
      .from(customers)
      .where(whereClause),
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

// GET /customers/:id
customersRouter.get('/:id', async (c) => {
  const id = c.req.param('id')
  const [customer] = await db.select().from(customers).where(eq(customers.id, id)).limit(1)

  if (!customer) throw new HTTPException(404, { message: 'Customer not found' })

  return c.json({ data: customer })
})

// GET /customers/:id/orders
customersRouter.get('/:id/orders', async (c) => {
  const id = c.req.param('id')
  const [customer] = await db.select().from(customers).where(eq(customers.id, id)).limit(1)

  if (!customer) throw new HTTPException(404, { message: 'Customer not found' })

  const customerOrders = await db.query.orders.findMany({
    where: eq(orders.customerId, id),
    with: { items: { with: { product: true } } },
    orderBy: (o, { desc }) => [desc(o.createdAt)],
  })

  return c.json({ data: customerOrders })
})

// POST /customers
customersRouter.post('/', zValidator('json', createCustomerSchema), async (c) => {
  const input = c.req.valid('json')

  const existing = await db
    .select({ id: customers.id })
    .from(customers)
    .where(eq(customers.email, input.email))
    .limit(1)

  if (existing.length > 0) {
    throw new HTTPException(409, { message: 'A customer with this email already exists' })
  }

  const [created] = await db.insert(customers).values(input).returning()
  return c.json({ data: created }, 201)
})

// PUT /customers/:id
customersRouter.put('/:id', zValidator('json', updateCustomerSchema), async (c) => {
  const id = c.req.param('id')
  const input = c.req.valid('json')

  if (Object.keys(input).length === 0) {
    throw new HTTPException(400, { message: 'No fields provided to update' })
  }

  if (input.email) {
    const conflict = await db
      .select({ id: customers.id })
      .from(customers)
      .where(eq(customers.email, input.email))
      .limit(1)

    if (conflict.length > 0 && conflict[0]!.id !== id) {
      throw new HTTPException(409, { message: 'Email is already in use by another customer' })
    }
  }

  const [updated] = await db
    .update(customers)
    .set({ ...input, updatedAt: new Date() })
    .where(eq(customers.id, id))
    .returning()

  if (!updated) throw new HTTPException(404, { message: 'Customer not found' })

  return c.json({ data: updated })
})

// DELETE /customers/:id
customersRouter.delete('/:id', async (c) => {
  const id = c.req.param('id')

  const activeOrders = await db
    .select({ id: orders.id })
    .from(orders)
    .where(eq(orders.customerId, id))
    .limit(1)

  if (activeOrders.length > 0) {
    throw new HTTPException(409, {
      message: 'Cannot delete customer with existing orders. Deactivate the customer instead.',
    })
  }

  const [deleted] = await db.delete(customers).where(eq(customers.id, id)).returning()

  if (!deleted) throw new HTTPException(404, { message: 'Customer not found' })

  return c.json({ data: deleted })
})
