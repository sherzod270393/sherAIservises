import { NextRequest } from 'next/server';

export function isAdminAuthorized(req: NextRequest): boolean {
  const configuredToken = process.env.ADMIN_API_TOKEN;
  if (!configuredToken || configuredToken.trim().length === 0) {
    return false;
  }

  const authHeader = req.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return false;
  }

  const providedToken = authHeader.slice('Bearer '.length).trim();
  return providedToken.length > 0 && providedToken === configuredToken;
}
