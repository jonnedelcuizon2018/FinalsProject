const configuredBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim()

export const API_BASE_URL = (configuredBaseUrl || '/api').replace(/\/+$/, '')

export class ApiError extends Error {
  constructor(message, { status = 0, errors = {} } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.errors = errors
  }
}

async function request(path, { method = 'GET', body, token } = {}) {
  const headers = {
    Accept: 'application/json',
  }

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  let response

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new ApiError(
      'Unable to reach the API. Make sure the Laravel server is running, then try again.',
      { status: 0 },
    )
  }

  const text = await response.text()
  let data = {}

  if (text) {
    try {
      data = JSON.parse(text)
    } catch {
      data = {}
    }
  }

  if (!response.ok) {
    const errors = data?.errors ?? {}
    const firstFieldError = Object.values(errors).flat()[0]
    const message =
      firstFieldError ||
      data?.message ||
      `The request could not be completed (${response.status}).`

    throw new ApiError(message, {
      status: response.status,
      errors,
    })
  }

  return data
}

export const authApi = {
  login: (credentials) =>
    request('/login', {
      method: 'POST',
      body: credentials,
    }),

  register: (details) =>
    request('/register', {
      method: 'POST',
      body: details,
    }),

  me: (token) =>
    request('/user', {
      token,
    }),

  logout: (token) =>
    request('/logout', {
      method: 'POST',
      token,
    }),
}
