import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'
import { secureHeaders } from 'hono/secure-headers'
import { customersRouter } from './routes/customers.js'
import { productsRouter } from './routes/products.js'
import { ordersRouter } from './routes/orders.js'
import { errorHandler } from './middleware/error.js'

const app = new Hono()

// ─── Global Middleware ────────────────────────────────────────────────────────

app.use('*', logger())
app.use('*', secureHeaders())
app.use(
  '*',
  cors({
    origin: process.env['CORS_ORIGIN'] ?? '*',
    allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'Authorization', 'X-API-Key'],
  }),
)

// ─── Health Check ─────────────────────────────────────────────────────────────

app.get('/health', (c) =>
  c.json({ status: 'ok', timestamp: new Date().toISOString(), service: 'bike-store-api' }),
)

// ─── Routes ───────────────────────────────────────────────────────────────────

app.route('/customers', customersRouter)
app.route('/products', productsRouter)
app.route('/orders', ordersRouter)

// ─── Error Handler ────────────────────────────────────────────────────────────

app.onError(errorHandler)

// ─── 404 ──────────────────────────────────────────────────────────────────────

app.notFound((c) => c.json({ error: 'Not found' }, 404))

// ─── Start ────────────────────────────────────────────────────────────────────

const port = parseInt(process.env['PORT'] ?? '3000', 10)
console.log(`Bike Store API running on http://localhost:${port}`)

export default {
  port,
  fetch: app.fetch,
}
