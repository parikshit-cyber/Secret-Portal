interface LoginResult {
  success: boolean;
  message: string;
  locked?: boolean;
  remaining?: number;
}

export async function loginWithCode(code: string): Promise<LoginResult> {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ code }),
  });
  return res.json();
}

export async function verifySession(): Promise<{ authenticated: boolean; session_id?: string }> {
  try {
    const res = await fetch("/api/auth/verify", {
      credentials: "include",
    });
    if (!res.ok) return { authenticated: false };
    return res.json();
  } catch {
    return { authenticated: false };
  }
}
