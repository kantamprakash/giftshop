"use client";

const KEY = "admin-auth";

export const auth = {
  get: () => (typeof window === "undefined" ? null : sessionStorage.getItem(KEY)),
  set: (user: string, pass: string) => sessionStorage.setItem(KEY, "Basic " + btoa(unescape(encodeURIComponent(`${user}:${pass}`)))),
  clear: () => sessionStorage.removeItem(KEY),
};

export class AuthError extends Error {}

export async function adminFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = auth.get();
  const headers = new Headers(init.headers);
  if (token) headers.set("Authorization", token);
  if (init.body && !(init.body instanceof FormData)) headers.set("Content-Type", "application/json");
  const res = await fetch(`/api/admin${path}`, { ...init, headers });
  if (res.status === 401) {
    auth.clear();
    throw new AuthError("Please log in again.");
  }
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error ?? `Request failed (${res.status})`);
  }
  if (res.status === 204) return undefined as T;
  const type = res.headers.get("Content-Type") ?? "";
  return (type.includes("json") ? res.json() : res.blob()) as Promise<T>;
}

export async function downloadFile(path: string, filename: string) {
  const blob = await adminFetch<Blob>(path);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
