import Redis from "ioredis";
import { env } from "./env";

/**
 * Upstash Redis client for:
 * - Session caching (faster reads than database)
 * - Bull queue (background jobs)
 * - Socket.io adapter (real-time features)
 * - Rate limiting
 * - General caching
 */
export const redis = new Redis(env.REDIS_URL, {
  maxRetriesPerRequest: 3,
  retryStrategy: (times) => {
    // Exponential backoff: 50ms, 100ms, 200ms, 400ms, 800ms
    const delay = Math.min(times * 50, 2000);
    return delay;
  },
  reconnectOnError: (err) => {
    const targetError = "READONLY";
    if (err.message.includes(targetError)) {
      // Only reconnect when the error contains "READONLY"
      return true;
    }
    return false;
  },
  // Upstash-specific settings
  family: 6, // Use IPv6 if available
  lazyConnect: false, // Connect immediately
  enableOfflineQueue: true,
  // TLS configuration for Upstash
  tls: env.REDIS_URL.startsWith("rediss://")
    ? {
        rejectUnauthorized: false,
      }
    : undefined,
});

/**
 * Redis connection event handlers
 */
redis.on("connect", () => {
  console.log("✅ Redis connected successfully");
});

redis.on("error", (error) => {
  console.error("❌ Redis connection error:", error);
});

redis.on("close", () => {
  console.log("⚠️  Redis connection closed");
});

redis.on("reconnecting", () => {
  console.log("🔄 Redis reconnecting...");
});

/**
 * Session cache helpers
 * Cache session data for faster reads (complementing database storage)
 */
export const sessionCache = {
  /**
   * Get cached session data
   */
  async get(sessionId: string) {
    try {
      const data = await redis.get(`session:${sessionId}`);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error("Error getting session from cache:", error);
      return null;
    }
  },

  /**
   * Set session data in cache with TTL
   * @param sessionId - Session ID
   * @param data - Session data
   * @param ttl - Time to live in seconds (default: 7 days)
   */
  async set(sessionId: string, data: unknown, ttl = 60 * 60 * 24 * 7) {
    try {
      await redis.setex(`session:${sessionId}`, ttl, JSON.stringify(data));
    } catch (error) {
      console.error("Error setting session in cache:", error);
    }
  },

  /**
   * Delete session from cache
   */
  async delete(sessionId: string) {
    try {
      await redis.del(`session:${sessionId}`);
    } catch (error) {
      console.error("Error deleting session from cache:", error);
    }
  },

  /**
   * Delete all sessions for a user
   */
  async deleteUserSessions(userId: string) {
    try {
      const pattern = `session:*`;
      const keys = await redis.keys(pattern);

      // Filter keys by user ID (requires getting each session to check)
      const pipeline = redis.pipeline();
      for (const key of keys) {
        const data = await redis.get(key);
        if (data) {
          const session = JSON.parse(data);
          if (session.userId === userId) {
            pipeline.del(key);
          }
        }
      }
      await pipeline.exec();
    } catch (error) {
      console.error("Error deleting user sessions from cache:", error);
    }
  },
};

/**
 * General purpose cache helpers
 */
export const cache = {
  /**
   * Get cached value
   */
  async get<T>(key: string): Promise<T | null> {
    try {
      const data = await redis.get(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error(`Error getting cache key ${key}:`, error);
      return null;
    }
  },

  /**
   * Set cached value with TTL
   */
  async set(key: string, value: unknown, ttl = 60 * 60): Promise<void> {
    try {
      await redis.setex(key, ttl, JSON.stringify(value));
    } catch (error) {
      console.error(`Error setting cache key ${key}:`, error);
    }
  },

  /**
   * Delete cached value
   */
  async delete(key: string): Promise<void> {
    try {
      await redis.del(key);
    } catch (error) {
      console.error(`Error deleting cache key ${key}:`, error);
    }
  },

  /**
   * Delete multiple keys by pattern
   */
  async deletePattern(pattern: string): Promise<void> {
    try {
      const keys = await redis.keys(pattern);
      if (keys.length > 0) {
        await redis.del(...keys);
      }
    } catch (error) {
      console.error(`Error deleting cache pattern ${pattern}:`, error);
    }
  },
};

/**
 * Rate limiting helpers
 */
export const rateLimit = {
  /**
   * Check if rate limit is exceeded
   * @param key - Rate limit key (e.g., "auth:login:user@email.com")
   * @param max - Maximum requests allowed
   * @param window - Time window in seconds
   * @returns true if limit is exceeded
   */
  async isExceeded(key: string, max: number, window: number): Promise<boolean> {
    try {
      const current = await redis.incr(key);

      if (current === 1) {
        await redis.expire(key, window);
      }

      return current > max;
    } catch (error) {
      console.error(`Error checking rate limit for ${key}:`, error);
      return false; // Fail open - don't block on Redis errors
    }
  },

  /**
   * Reset rate limit for a key
   */
  async reset(key: string): Promise<void> {
    try {
      await redis.del(key);
    } catch (error) {
      console.error(`Error resetting rate limit for ${key}:`, error);
    }
  },
};

/**
 * Graceful shutdown
 */
process.on("SIGTERM", async () => {
  console.log("SIGTERM signal received: closing Redis connection");
  await redis.quit();
});

process.on("SIGINT", async () => {
  console.log("SIGINT signal received: closing Redis connection");
  await redis.quit();
});

export default redis;
