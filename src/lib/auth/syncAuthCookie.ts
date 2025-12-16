// lib/auth/syncAuthCookies.ts
export function syncAuthCookies(payload: {
  token: string;
  role: string;
  bankId?: string;
  merchantId?: string;
}) {
  document.cookie = `pl_token=${payload.token}; path=/; secure; samesite=lax`;

  document.cookie = `pl_user=${JSON.stringify({
    role: payload.role,
    bankId: payload.bankId ?? null,
    merchantId: payload.merchantId ?? null,
  })}; path=/; secure; samesite=lax`;
}
