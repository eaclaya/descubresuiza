
import { useState, useCallback } from 'react';

interface RateLimitConfig {
  maxAttempts: number;
  windowMs: number;
  blockDurationMs: number;
}

interface AttemptRecord {
  count: number;
  windowStart: number;
  blockedUntil?: number;
}

export const useRateLimiter = (config: RateLimitConfig) => {
  const [attempts, setAttempts] = useState<Map<string, AttemptRecord>>(new Map());

  const isBlocked = useCallback((identifier: string): boolean => {
    const record = attempts.get(identifier);
    if (!record) return false;

    const now = Date.now();
    
    // Check if still in block period
    if (record.blockedUntil && now < record.blockedUntil) {
      return true;
    }

    // Reset if window has expired
    if (now - record.windowStart > config.windowMs) {
      attempts.delete(identifier);
      return false;
    }

    return false;
  }, [attempts, config.windowMs]);

  const recordAttempt = useCallback((identifier: string): { blocked: boolean; remainingAttempts: number } => {
    const now = Date.now();
    const record = attempts.get(identifier);

    if (!record) {
      // First attempt
      setAttempts(prev => new Map(prev).set(identifier, {
        count: 1,
        windowStart: now
      }));
      return { blocked: false, remainingAttempts: config.maxAttempts - 1 };
    }

    // Check if window has expired
    if (now - record.windowStart > config.windowMs) {
      setAttempts(prev => new Map(prev).set(identifier, {
        count: 1,
        windowStart: now
      }));
      return { blocked: false, remainingAttempts: config.maxAttempts - 1 };
    }

    // Increment attempt count
    const newCount = record.count + 1;
    const blocked = newCount >= config.maxAttempts;
    
    setAttempts(prev => new Map(prev).set(identifier, {
      ...record,
      count: newCount,
      blockedUntil: blocked ? now + config.blockDurationMs : undefined
    }));

    return {
      blocked,
      remainingAttempts: Math.max(0, config.maxAttempts - newCount)
    };
  }, [attempts, config]);

  const getBlockTimeRemaining = useCallback((identifier: string): number => {
    const record = attempts.get(identifier);
    if (!record?.blockedUntil) return 0;
    
    return Math.max(0, record.blockedUntil - Date.now());
  }, [attempts]);

  const reset = useCallback((identifier: string) => {
    setAttempts(prev => {
      const newMap = new Map(prev);
      newMap.delete(identifier);
      return newMap;
    });
  }, []);

  return {
    isBlocked,
    recordAttempt,
    getBlockTimeRemaining,
    reset
  };
};
