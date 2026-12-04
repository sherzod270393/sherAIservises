import crypto from 'crypto';
import { NextRequest } from 'next/server';

function hashToken(value: string): Buffer {
  return crypto.createHash('sha256').update(value, 'utf8').digest();
}

export function isAdminAuthorized(req: NextRequest): boolean {
  const configuredToken = process.env.ADMIN_API_TOKEN?.trim();
  if (!configuredToken || configuredToken.length === 0) {
    return false;
  }

  const authHeader = req.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return false;
  }

  const providedToken = authHeader.slice('Bearer '.length).trim();
  if (providedToken.length === 0) {
    return false;
  }

  return crypto.timingSafeEqual(
    hashToken(providedToken),
    hashToken(configuredToken)
  );
}
