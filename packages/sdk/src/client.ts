export interface BikeStoreClientOptions {
  /** Base URL of the Bike Store API (e.g. "http://localhost:3000") */
  baseUrl: string
  /** Optional API key sent as X-API-Key header */
  apiKey?: string
  /** Override the fetch implementation (useful for testing) */
  fetch?: typeof globalThis.fetch
}

export class BikeStoreError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly body?: unknown,
  ) {
    super(message)
    this.name = 'BikeStoreError'
  }
}

export class HttpClient {
  private readonly baseUrl: string
  private readonly headers: Record<string, string>
  private readonly fetchFn: typeof globalThis.fetch

  constructor(options: BikeStoreClientOptions) {
    this.baseUrl = options.baseUrl.replace(/\/$/, '')
    this.fetchFn = options.fetch ?? globalThis.fetch.bind(globalThis)
    this.headers = {
      'Content-Type': 'application/json',
      ...(options.apiKey ? { 'X-API-Key': options.apiKey } : {}),
    }
  }

  private buildUrl(path: string, params?: Record<string, string | number | boolean | undefined>): string {
    const url = new URL(`${this.baseUrl}${path}`)
    if (params) {
      for (const [key, value] of Object.entries(params)) {
        if (value !== undefined) {
          url.searchParams.set(key, String(value))
        }
      }
    }
    return url.toString()
  }

  async get<T>(path: string, params?: Record<string, string | number | boolean | undefined>): Promise<T> {
    const response = await this.fetchFn(this.buildUrl(path, params), {
      method: 'GET',
      headers: this.headers,
    })
    return this.handleResponse<T>(response)
  }

  async post<T>(path: string, body: unknown): Promise<T> {
    const response = await this.fetchFn(this.buildUrl(path), {
      method: 'POST',
      headers: this.headers,
      body: JSON.stringify(body),
    })
    return this.handleResponse<T>(response)
  }

  async put<T>(path: string, body: unknown): Promise<T> {
    const response = await this.fetchFn(this.buildUrl(path), {
      method: 'PUT',
      headers: this.headers,
      body: JSON.stringify(body),
    })
    return this.handleResponse<T>(response)
  }

  async delete<T>(path: string): Promise<T> {
    const response = await this.fetchFn(this.buildUrl(path), {
      method: 'DELETE',
      headers: this.headers,
    })
    return this.handleResponse<T>(response)
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    const contentType = response.headers.get('content-type') ?? ''
    const body = contentType.includes('application/json') ? await response.json() : await response.text()

    if (!response.ok) {
      const message =
        typeof body === 'object' && body !== null && 'error' in body
          ? String((body as Record<string, unknown>)['error'])
          : `HTTP ${response.status}`
      throw new BikeStoreError(response.status, message, body)
    }

    return body as T
  }
}
