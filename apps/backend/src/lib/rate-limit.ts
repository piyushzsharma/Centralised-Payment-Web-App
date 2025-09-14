// Simple in-memory rate limiter
interface RateLimitEntry {
  count: number
  resetTime: number
}

const rateLimitStore = new Map<string, RateLimitEntry>()
const authRateLimitStore = new Map<string, RateLimitEntry>()

const RATE_LIMIT_MAX = parseInt(process.env.RATE_LIMIT_MAX || '100')
const RATE_LIMIT_WINDOW = parseInt(process.env.RATE_LIMIT_WINDOW || '900') * 1000 // Convert to ms
const AUTH_RATE_LIMIT_MAX = 5
const AUTH_RATE_LIMIT_WINDOW = 900 * 1000 // 15 minutes in ms

function cleanupExpiredEntries(store: Map<string, RateLimitEntry>) {
  const now = Date.now()
  const keysToDelete: string[] = []
  
  store.forEach((entry, key) => {
    if (now > entry.resetTime) {
      keysToDelete.push(key)
    }
  })
  
  keysToDelete.forEach(key => store.delete(key))
}

export async function rateLimit(identifier: string): Promise<boolean> {
  cleanupExpiredEntries(rateLimitStore)
  
  const now = Date.now()
  const entry = rateLimitStore.get(identifier)
  
  if (!entry) {
    rateLimitStore.set(identifier, {
      count: 1,
      resetTime: now + RATE_LIMIT_WINDOW
    })
    return true
  }
  
  if (now > entry.resetTime) {
    rateLimitStore.set(identifier, {
      count: 1,
      resetTime: now + RATE_LIMIT_WINDOW
    })
    return true
  }
  
  if (entry.count >= RATE_LIMIT_MAX) {
    return false
  }
  
  entry.count++
  return true
}

export async function authRateLimit(identifier: string): Promise<boolean> {
  cleanupExpiredEntries(authRateLimitStore)
  
  const now = Date.now()
  const entry = authRateLimitStore.get(identifier)
  
  if (!entry) {
    authRateLimitStore.set(identifier, {
      count: 1,
      resetTime: now + AUTH_RATE_LIMIT_WINDOW
    })
    return true
  }
  
  if (now > entry.resetTime) {
    authRateLimitStore.set(identifier, {
      count: 1,
      resetTime: now + AUTH_RATE_LIMIT_WINDOW
    })
    return true
  }
  
  if (entry.count >= AUTH_RATE_LIMIT_MAX) {
    return false
  }
  
  entry.count++
  return true
}
