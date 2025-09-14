const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

class ApiClient {
  private baseURL: string

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    }

    const response = await fetch(url, config)
    
    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Unknown error' }))
      throw new Error(error.message || `HTTP ${response.status}`)
    }

    return response.json()
  }

  // Auth endpoints
  async register(data: {
    name: string
    email: string
    password: string
    role: 'CLIENT' | 'MERCHANT'
  }) {
    return this.request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  // Wallet endpoints
  async getBalance() {
    return this.request<{ balance: string; updatedAt: string }>('/api/wallet/balance')
  }

  async transfer(data: {
    receiverEmail: string
    amount: number
    description?: string
    type: 'P2P_TRANSFER' | 'MERCHANT_PAYMENT'
  }) {
    return this.request('/api/wallet/transfer', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  // Transaction endpoints
  async getTransactions(params?: {
    page?: number
    limit?: number
  }) {
    const searchParams = new URLSearchParams()
    if (params?.page) searchParams.set('page', params.page.toString())
    if (params?.limit) searchParams.set('limit', params.limit.toString())
    
    const query = searchParams.toString()
    return this.request(`/api/transactions${query ? `?${query}` : ''}`)
  }

  // User endpoints
  async getUsers(params?: {
    search?: string
    role?: 'CLIENT' | 'MERCHANT'
  }) {
    const searchParams = new URLSearchParams()
    if (params?.search) searchParams.set('search', params.search)
    if (params?.role) searchParams.set('role', params.role)
    
    const query = searchParams.toString()
    return this.request(`/api/users${query ? `?${query}` : ''}`)
  }
}

export const apiClient = new ApiClient()
export default apiClient
