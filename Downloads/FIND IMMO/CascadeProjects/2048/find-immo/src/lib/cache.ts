// Caching strategies for FIND Immo

interface CacheItem<T> {
  data: T
  timestamp: number
  ttl: number
  key: string
}

interface CacheOptions {
  ttl?: number // Time to live in milliseconds
  maxSize?: number
  strategy?: 'lru' | 'fifo' | 'lfu'
}

class MemoryCache {
  private cache = new Map<string, CacheItem<any>>()
  private maxSize: number
  private strategy: 'lru' | 'fifo' | 'lfu'
  private accessOrder: string[] = []
  private accessFrequency = new Map<string, number>()

  constructor(options: CacheOptions = {}) {
    this.maxSize = options.maxSize || 100
    this.strategy = options.strategy || 'lru'
  }

  set<T>(key: string, data: T, ttl: number = 300000): void { // Default 5 minutes
    // Check if we need to evict
    if (this.cache.size >= this.maxSize && !this.cache.has(key)) {
      this.evict()
    }

    const cacheItem: CacheItem<T> = {
      data,
      timestamp: Date.now(),
      ttl,
      key
    }

    this.cache.set(key, cacheItem)
    this.updateAccessInfo(key)
  }

  get<T>(key: string): T | null {
    const item = this.cache.get(key)
    
    if (!item) {
      return null
    }

    // Check if expired
    if (Date.now() - item.timestamp > item.ttl) {
      this.cache.delete(key)
      this.removeFromAccessInfo(key)
      return null
    }

    this.updateAccessInfo(key)
    return item.data
  }

  has(key: string): boolean {
    return this.get(key) !== null
  }

  delete(key: string): boolean {
    const deleted = this.cache.delete(key)
    if (deleted) {
      this.removeFromAccessInfo(key)
    }
    return deleted
  }

  clear(): void {
    this.cache.clear()
    this.accessOrder = []
    this.accessFrequency.clear()
  }

  size(): number {
    return this.cache.size
  }

  keys(): string[] {
    return Array.from(this.cache.keys())
  }

  // Eviction strategies
  private evict(): void {
    switch (this.strategy) {
      case 'lru':
        this.evictLRU()
        break
      case 'fifo':
        this.evictFIFO()
        break
      case 'lfu':
        this.evictLFU()
        break
    }
  }

  private evictLRU(): void {
    if (this.accessOrder.length === 0) return
    const lruKey = this.accessOrder[0]
    this.cache.delete(lruKey)
    this.removeFromAccessInfo(lruKey)
  }

  private evictFIFO(): void {
    if (this.accessOrder.length === 0) return
    const fifoKey = this.accessOrder[0]
    this.cache.delete(fifoKey)
    this.removeFromAccessInfo(fifoKey)
  }

  private evictLFU(): void {
    let lfuKey: string | null = null
    let minFrequency = Infinity

    for (const [key, frequency] of this.accessFrequency.entries()) {
      if (frequency < minFrequency) {
        minFrequency = frequency
        lfuKey = key
      }
    }

    if (lfuKey) {
      this.cache.delete(lfuKey)
      this.removeFromAccessInfo(lfuKey)
    }
  }

  private updateAccessInfo(key: string): void {
    // Update access order for LRU/FIFO
    const index = this.accessOrder.indexOf(key)
    if (index > -1) {
      this.accessOrder.splice(index, 1)
    }
    this.accessOrder.push(key)

    // Update access frequency for LFU
    const currentFreq = this.accessFrequency.get(key) || 0
    this.accessFrequency.set(key, currentFreq + 1)
  }

  private removeFromAccessInfo(key: string): void {
    const index = this.accessOrder.indexOf(key)
    if (index > -1) {
      this.accessOrder.splice(index, 1)
    }
    this.accessFrequency.delete(key)
  }

  // Cleanup expired items
  cleanup(): number {
    let cleanedCount = 0
    const now = Date.now()

    for (const [key, item] of this.cache.entries()) {
      if (now - item.timestamp > item.ttl) {
        this.cache.delete(key)
        this.removeFromAccessInfo(key)
        cleanedCount++
      }
    }

    return cleanedCount
  }

  // Get cache statistics
  getStats() {
    return {
      size: this.cache.size,
      maxSize: this.maxSize,
      strategy: this.strategy,
      hitRate: this.calculateHitRate(),
      memoryUsage: this.estimateMemoryUsage()
    }
  }

  private calculateHitRate(): number {
    // This would require tracking hits and misses
    return 0 // Placeholder
  }

  private estimateMemoryUsage(): number {
    // Rough estimation in bytes
    let totalSize = 0
    for (const [key, item] of this.cache.entries()) {
      totalSize += key.length * 2 // UTF-16
      totalSize += JSON.stringify(item.data).length * 2
      totalSize += 64 // Metadata overhead
    }
    return totalSize
  }
}

// Distributed cache interface (for Redis/Memcached)
interface DistributedCache {
  get<T>(key: string): Promise<T | null>
  set<T>(key: string, data: T, ttl?: number): Promise<void>
  delete(key: string): Promise<boolean>
  clear(): Promise<void>
  exists(key: string): Promise<boolean>
}

// Redis implementation (mock)
class RedisCache implements DistributedCache {
  private cache = new Map<string, { data: any; expiry: number }>()

  async get<T>(key: string): Promise<T | null> {
    const item = this.cache.get(key)
    if (!item) return null
    
    if (Date.now() > item.expiry) {
      this.cache.delete(key)
      return null
    }
    
    return item.data
  }

  async set<T>(key: string, data: T, ttl: number = 300000): Promise<void> {
    this.cache.set(key, {
      data,
      expiry: Date.now() + ttl
    })
  }

  async delete(key: string): Promise<boolean> {
    return this.cache.delete(key)
  }

  async clear(): Promise<void> {
    this.cache.clear()
  }

  async exists(key: string): Promise<boolean> {
    const item = this.cache.get(key)
    if (!item) return false
    
    if (Date.now() > item.expiry) {
      this.cache.delete(key)
      return false
    }
    
    return true
  }
}

// Cache manager with multiple layers
class CacheManager {
  private memoryCache: MemoryCache
  private distributedCache?: DistributedCache
  private defaultTTL: number

  constructor(options: {
    memory?: CacheOptions
    distributed?: boolean
    defaultTTL?: number
  } = {}) {
    this.memoryCache = new MemoryCache(options.memory)
    this.distributedCache = options.distributed ? new RedisCache() : undefined
    this.defaultTTL = options.defaultTTL || 300000 // 5 minutes
  }

  async get<T>(key: string): Promise<T | null> {
    // Try memory cache first
    let data = this.memoryCache.get<T>(key)
    
    if (data !== null) {
      return data
    }

    // Try distributed cache
    if (this.distributedCache) {
      data = await this.distributedCache.get<T>(key)
      
      if (data !== null) {
        // Store in memory cache for faster access
        this.memoryCache.set(key, data, this.defaultTTL)
        return data
      }
    }

    return null
  }

  async set<T>(key: string, data: T, ttl: number = this.defaultTTL): Promise<void> {
    // Store in memory cache
    this.memoryCache.set(key, data, ttl)
    
    // Store in distributed cache
    if (this.distributedCache) {
      await this.distributedCache.set(key, data, ttl)
    }
  }

  async delete(key: string): Promise<boolean> {
    const memoryDeleted = this.memoryCache.delete(key)
    const distributedDeleted = this.distributedCache ? 
      await this.distributedCache.delete(key) : true
    
    return memoryDeleted || distributedDeleted
  }

  async clear(): Promise<void> {
    this.memoryCache.clear()
    if (this.distributedCache) {
      await this.distributedCache.clear()
    }
  }

  // Cache warming
  async warm<T>(keys: string[], fetcher: (key: string) => Promise<T>): Promise<void> {
    const promises = keys.map(async (key) => {
      const data = await fetcher(key)
      await this.set(key, data)
    })
    
    await Promise.all(promises)
  }

  // Cache invalidation
  async invalidate(pattern: string): Promise<number> {
    let invalidated = 0
    
    for (const key of this.memoryCache.keys()) {
      if (key.includes(pattern)) {
        this.memoryCache.delete(key)
        invalidated++
      }
    }
    
    return invalidated
  }

  getStats() {
    return {
      memory: this.memoryCache.getStats(),
      distributed: this.distributedCache ? 'active' : 'inactive'
    }
  }
}

// React hooks for caching
import { useState, useEffect, useCallback } from 'react'

export function useCache<T>(
  key: string,
  fetcher: () => Promise<T>,
  options: {
    ttl?: number
    enabled?: boolean
    revalidateOnFocus?: boolean
    revalidateOnReconnect?: boolean
  } = {}
) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)
  
  const {
    ttl = 300000,
    enabled = true,
    revalidateOnFocus = true,
    revalidateOnReconnect = true
  } = options

  const fetchData = useCallback(async () => {
    if (!enabled) return
    
    setLoading(true)
    setError(null)
    
    try {
      // Try cache first
      const cached = await cacheManager.get<T>(key)
      if (cached) {
        setData(cached)
        return
      }
      
      // Fetch fresh data
      const freshData = await fetcher()
      await cacheManager.set(key, freshData, ttl)
      setData(freshData)
    } catch (err) {
      setError(err as Error)
    } finally {
      setLoading(false)
    }
  }, [key, fetcher, ttl, enabled])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  useEffect(() => {
    if (!revalidateOnFocus) return
    
    const handleFocus = () => fetchData()
    window.addEventListener('focus', handleFocus)
    
    return () => window.removeEventListener('focus', handleFocus)
  }, [fetchData, revalidateOnFocus])

  useEffect(() => {
    if (!revalidateOnReconnect) return
    
    const handleOnline = () => fetchData()
    window.addEventListener('online', handleOnline)
    
    return () => window.removeEventListener('online', handleOnline)
  }, [fetchData, revalidateOnReconnect])

  const mutate = useCallback(async (newData?: T) => {
    if (newData) {
      await cacheManager.set(key, newData, ttl)
      setData(newData)
    } else {
      await fetchData()
    }
  }, [key, ttl, fetchData])

  return {
    data,
    loading,
    error,
    mutate,
    refetch: fetchData
  }
}

// API response caching decorator
export function withCache<T extends (...args: any[]) => Promise<any>>(
  fn: T,
  options: {
    ttl?: number
    keyGenerator?: (...args: Parameters<T>) => string
    invalidateOn?: string[]
  } = {}
): T {
  const {
    ttl = 300000,
    keyGenerator = (...args) => JSON.stringify(args),
    invalidateOn = []
  } = options

  return (async (...args: Parameters<T>) => {
    const key = keyGenerator(...args)
    
    // Try cache first
    const cached = await cacheManager.get(key)
    if (cached) {
      return cached
    }
    
    // Execute function
    const result = await fn(...args)
    
    // Cache result
    await cacheManager.set(key, result, ttl)
    
    // Invalidate related cache entries
    for (const pattern of invalidateOn) {
      await cacheManager.invalidate(pattern)
    }
    
    return result
  }) as T
}

// Global cache manager instance
export const cacheManager = new CacheManager({
  memory: {
    maxSize: 200,
    strategy: 'lru'
  },
  distributed: false, // Enable in production
  defaultTTL: 300000
})

// Periodic cleanup
setInterval(() => {
  const memoryCache = (cacheManager as any).memoryCache
  if (memoryCache && typeof memoryCache.cleanup === 'function') {
    const cleaned = memoryCache.cleanup()
    if (cleaned > 0) {
      console.log(`Cache cleanup: removed ${cleaned} expired items`)
    }
  }
}, 60000) // Every minute

export { MemoryCache, RedisCache, CacheManager }
