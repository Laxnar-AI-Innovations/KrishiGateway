const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

export function token() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("kg_token");
}

export function setSession(accessToken: string, user: unknown) {
  localStorage.setItem("kg_token", accessToken);
  localStorage.setItem("kg_user", JSON.stringify(user));
}

export function clearSession() {
  localStorage.removeItem("kg_token");
  localStorage.removeItem("kg_user");
}

export function currentUser(): { sub: string; roles: string[]; accountKind: string; phone: string } | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("kg_user");
  return raw ? JSON.parse(raw) : null;
}

export function isSellerSession() {
  return currentUser()?.accountKind === "seller" && !!token();
}

export async function api<T = unknown>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  if (!(options.body instanceof FormData)) headers.set("Content-Type", "application/json");
  const t = token();
  if (t) headers.set("Authorization", `Bearer ${t}`);
  const res = await fetch(`${API}${path}`, { ...options, headers });
  const contentType = res.headers.get("content-type") || "";
  if (contentType.includes("application/pdf")) {
    if (!res.ok) throw new Error("Invoice download failed");
    return (await res.blob()) as T;
  }
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json?.message || json?.error?.message || "Request failed");
  }
  return (json.data ?? json) as T;
}

export function rupees(paise: number) {
  return `₹${(paise / 100).toFixed(2)}`;
}

export function fileUrl(id: string) {
  return `${API}/files/${id}`;
}

export async function apiBlob(path: string) {
  const headers = new Headers();
  const t = token();
  if (t) headers.set("Authorization", `Bearer ${t}`);
  const res = await fetch(`${API}${path}`, { headers });
  if (!res.ok) throw new Error("File could not be opened");
  return res.blob();
}
