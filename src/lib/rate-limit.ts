import crypto from 'node:crypto';
import type { Request, Response, NextFunction } from 'express';

export function createRateLimiter(options: { windowMs: number; max: number; keyPrefix: string }) {
  const hits = new Map<string, { count: number; resetAt: number }>();

  return (req: Request, res: Response, next: NextFunction): void => {
    const now = Date.now();
    // Clean expired keys opportunistically
    if (hits.size > 2000) {
      for (const [k, v] of hits.entries()) {
        if (v.resetAt <= now) hits.delete(k);
      }
    }

    // Use a coarse network key only in memory for anti-spam throttling; never persisted to DB
    const forwarded = req.headers['x-forwarded-for'];
    const rawIp = Array.isArray(forwarded)
      ? forwarded[0]
      : typeof forwarded === 'string'
        ? forwarded.split(',')[0]
        : req.socket.remoteAddress || 'unknown';
    const key = `${options.keyPrefix}:${crypto.createHash('sha256').update(rawIp.trim()).digest('hex').slice(0, 16)}`;

    const entry = hits.get(key);
    if (!entry || entry.resetAt <= now) {
      hits.set(key, { count: 1, resetAt: now + options.windowMs });
      next();
      return;
    }

    if (entry.count >= options.max) {
      res.status(429).json({
        error: 'Trop de requêtes effectuées en peu de temps. Merci de patienter quelques instants.',
      });
      return;
    }

    entry.count += 1;
    next();
  };
}
