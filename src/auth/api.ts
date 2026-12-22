export class ApiError extends Error {
  status: number;
  constructor(status: number) {
    super("Security demo request failed");
    this.status = status;
  }
}
async function send(path: string, method = "GET", body?: unknown) {
  const headers: Record<string, string> = {};
  if (method !== "GET") {
    const { token } = await request<{ token: string }>("/auth/csrf");
    if (!token) throw new ApiError(503);
    headers["X-CSRF-Token"] = token;
    headers["Content-Type"] = "application/json";
  }
  const result = await fetch("/api" + path, {
    credentials: "same-origin",
    mode: "same-origin",
    redirect: "error",
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
    method,
    headers,
    body: JSON.stringify(body),
  });
  if (!result.ok) throw new ApiError(result.status);
  return result;
}

export async function request<T>(
  path: string,
  method = "GET",
  body?: unknown,
): Promise<T> {
  return (await send(path, method, body)).json();
}
export async function logout() {
  await send("/auth/logout", "POST", {});
}
