export function isAdminRequest(authHeader: string | null) {
  const secret = process.env.ADMIN_SECRET;
  if (!secret) {
    return false;
  }

  return authHeader === `Bearer ${secret}`;
}
