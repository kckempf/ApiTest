import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { HTTPException } from 'hono/http-exception'
import { eq, and, gt, ilike, sql } from 'drizzle-orm'
import { db } from '../db/client.js'
import { products } from '../db/schema.js'
import {
  createProductSchema,
  updateProductSchema,
  productQuerySchema,
} from '../validators/product.js'

export const productsRouter = new Hono()

// GET /products
productsRouter.get('/', zValidator('query', productQuerySchema), async (c) => {
  const { page, limit, category, brand, inStock, search } = c.req.valid('query')
  const offset = (page - 1) * limit

  const conditions: ReturnType<typeof eq>[] = [eq(products.isActive, true)]

  if (category) conditions.push(eq(products.category, category))
  if (brand) conditions.push(ilike(products.brand, `%${brand}%`) as ReturnType<typeof eq>)
  if (inStock === 'true') conditions.push(gt(products.stockQuantity, 0) as ReturnType<typeof eq>)
  if (search) conditions.push(ilike(products.name, `%${search}%`) as ReturnType<typeof eq>)

  const whereClause = and(...conditions)

  const [rows, [countRow]] = await Promise.all([
    db
      .select()
      .from(products)
      .where(whereClause)
      .orderBy(products.category, products.brand, products.name)
      .limit(limit)
      .offset(offset),
    db.select({ count: sql<number>`count(*)::int` }).from(products).where(whereClause),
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

// GET /products/:id
productsRouter.get('/:id', async (c) => {
  const id = c.req.param('id')
  const [product] = await db.select().from(products).where(eq(products.id, id)).limit(1)

  if (!product) throw new HTTPException(404, { message: 'Product not found' })

  return c.json({ data: product })
})

// POST /products
productsRouter.post('/', zValidator('json', createProductSchema), async (c) => {
  const input = c.req.valid('json')

  const existing = await db
    .select({ id: products.id })
    .from(products)
    .where(eq(products.sku, input.sku))
    .limit(1)

  if (existing.length > 0) {
    throw new HTTPException(409, { message: 'A product with this SKU already exists' })
  }

  const [created] = await db.insert(products).values(input).returning()
  return c.json({ data: created }, 201)
})

// PUT /products/:id
productsRouter.put('/:id', zValidator('json', updateProductSchema), async (c) => {
  const id = c.req.param('id')
  const input = c.req.valid('json')

  if (Object.keys(input).length === 0) {
    throw new HTTPException(400, { message: 'No fields provided to update' })
  }

  const [updated] = await db
    .update(products)
    .set({ ...input, updatedAt: new Date() })
    .where(eq(products.id, id))
    .returning()

  if (!updated) throw new HTTPException(404, { message: 'Product not found' })

  return c.json({ data: updated })
})

// DELETE /products/:id
productsRouter.delete('/:id', async (c) => {
  const id = c.req.param('id')

  // Soft delete — mark inactive rather than destroying order history
  const [updated] = await db
    .update(products)
    .set({ isActive: false, updatedAt: new Date() })
    .where(and(eq(products.id, id), eq(products.isActive, true)))
    .returning()

  if (!updated) throw new HTTPException(404, { message: 'Product not found' })

  return c.json({ data: updated })
})
