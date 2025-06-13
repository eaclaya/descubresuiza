
import { useState, useCallback } from 'react';

interface RateLimiterConfig {
  maxAttempts: number;
  windowMs: number;
  blockDurationMs: number;
}

interface AttemptRecord {
  attempts: number;
  firstAttempt: number;
  blockedUntil?: number;
}

export const useRateLimiter = (config: RateLimiterConfig) => {
  const [records, setRecords] = useState<Map<string, AttemptRecord>>(new Map());

  const recordAttempt = useCallback((identifier: string) => {
    const now = Date.now();
    const record = records.get(identifier);

    if (!record) {
      const newRecord: AttemptRecord = {
        attempts: 1,
        firstAttempt: now,
      };
      setRecords(prev => new Map(prev).set(identifier, newRecord));
      return { remainingAttempts: config.maxAttempts - 1 };
    }

    // Check if window has expired
    if (now - record.firstAttempt > config.windowMs) {
      const newRecord: AttemptRecord = {
        attempts: 1,
        firstAttempt: now,
      };
      setRecords(prev => new Map(prev).set(identifier, newRecord));
      return { remainingAttempts: config.maxAttempts - 1 };
    }

    // Increment attempts
    const updatedRecord: AttemptRecord = {
      ...record,
      attempts: record.attempts + 1,
    };

    // Check if should be blocked
    if (updatedRecord.attempts >= config.maxAttempts) {
      updatedRecord.blockedUntil = now + config.blockDurationMs;
    }

    setRecords(prev => new Map(prev).set(identifier, updatedRecord));
    return { remainingAttempts: Math.max(0, config.maxAttempts - updatedRecord.attempts) };
  }, [records, config]);

  const isBlocked = useCallback((identifier: string): boolean => {
    const now = Date.now();
    const record = records.get(identifier);

    if (!record || !record.blockedUntil) {
      return false;
    }

    if (now > record.blockedUntil) {
      // Block has expired, clean up
      setRecords(prev => {
        const newMap = new Map(prev);
        newMap.delete(identifier);
        return newMap;
      });
      return false;
    }

    return true;
  }, [records]);

  const getBlockTimeRemaining = useCallback((identifier: string): number => {
    const now = Date.now();
    const record = records.get(identifier);

    if (!record || !record.blockedUntil) {
      return 0;
    }

    return Math.max(0, record.blockedUntil - now);
  }, [records]);

  const reset = useCallback((identifier: string) => {
    setRecords(prev => {
      const newMap = new Map(prev);
      newMap.delete(identifier);
      return newMap;
    });
  }, []);

  return {
    recordAttempt,
    isBlocked,
    getBlockTimeRemaining,
    reset,
  };
};
