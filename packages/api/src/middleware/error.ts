import type { Context } from 'hono'
import { HTTPException } from 'hono/http-exception'
import { ZodError } from 'zod'

export function errorHandler(err: Error, c: Context) {
  if (err instanceof HTTPException) {
    return c.json(
      { error: err.message, status: err.status },
      err.status,
    )
  }

  if (err instanceof ZodError) {
    return c.json(
      {
        error: 'Validation failed',
        issues: err.issues.map((i) => ({
          field: i.path.join('.'),
          message: i.message,
        })),
      },
      422,
    )
  }

  console.error('[UnhandledError]', err)
  return c.json({ error: 'Internal server error' }, 500)
}
