import { defineConfig } from 'drizzle-kit'
import { existsSync, readFileSync } from 'fs'
import { resolve } from 'path'

// Load .env from repo root when drizzle-kit runs outside of bun --env-file context
// drizzle-kit runs from the package directory, so ../../.env is the monorepo root
const envPath = resolve(process.cwd(), '../../.env')
if (existsSync(envPath)) {
  const text = readFileSync(envPath, 'utf-8')
  for (const line of text.split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eq = trimmed.indexOf('=')
    if (eq === -1) continue
    const key = trimmed.slice(0, eq).trim()
    const val = trimmed.slice(eq + 1).trim()
    if (key && !(key in process.env)) process.env[key] = val
  }
}

export default defineConfig({
  schema: './src/db/schema.ts',
  out: './migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env['DATABASE_URL'] ?? (() => { throw new Error('DATABASE_URL is required') })(),
  },
  verbose: true,
  strict: true,
})
