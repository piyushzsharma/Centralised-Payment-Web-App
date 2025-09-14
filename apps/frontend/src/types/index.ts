export interface User {
  id: string
  name: string
  email: string
  role: 'CLIENT' | 'MERCHANT'
  createdAt: string
  updatedAt: string
}

export interface Wallet {
  id: string
  userId: string
  balance: string
  createdAt: string
  updatedAt: string
}

export interface Transaction {
  id: string
  senderId: string
  receiverId: string
  amount: string
  type: 'P2P_TRANSFER' | 'MERCHANT_PAYMENT' | 'WALLET_TOPUP' | 'WALLET_WITHDRAWAL'
  status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED'
  description?: string
  createdAt: string
  updatedAt: string
  sender: {
    name: string
    email: string
  }
  receiver: {
    name: string
    email: string
  }
  isIncoming: boolean
}

export interface ApiResponse<T> {
  data?: T
  message?: string
  error?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      name: string
      email: string
      role: 'CLIENT' | 'MERCHANT'
    }
  }

  interface User {
    role: 'CLIENT' | 'MERCHANT'
  }
}
