const BASE = "/api";

async function req<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json", ...(options?.headers ?? {}) },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(body.error ?? res.statusText);
  }
  return res.json() as Promise<T>;
}

export async function uploadImage(file: File): Promise<string> {
  const form = new FormData();
  form.append("image", file);
  const res = await fetch(`${BASE}/admin/upload`, {
    method: "POST",
    credentials: "include",
    body: form,
  });
  if (!res.ok) throw new Error("Upload fehlgeschlagen");
  const data = await res.json() as { url: string };
  return data.url;
}

export const adminApi = {
  auth: {
    login: (username: string, password: string) =>
      req<{ ok: boolean; username: string }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ username, password }),
      }),
    logout: () => req<{ ok: boolean }>("/auth/logout", { method: "POST" }),
    me: () => req<{ authenticated: boolean; username?: string }>("/auth/me"),
  },
  content: {
    hero: () => req<Record<string, string> | null>("/content/hero"),
    services: () => req<Record<string, unknown>[]>("/content/services"),
    testimonials: () => req<Record<string, unknown>[]>("/content/testimonials"),
    projects: () => req<Record<string, unknown>[]>("/content/projects"),
    about: () => req<Record<string, unknown> | null>("/content/about"),
    contact: () => req<Record<string, string> | null>("/content/contact"),
  },
  admin: {
    updateHero: (data: Record<string, unknown>) =>
      req("/admin/hero", { method: "PUT", body: JSON.stringify(data) }),
    updateService: (id: number, data: Record<string, unknown>) =>
      req(`/admin/services/${id}`, { method: "PUT", body: JSON.stringify(data) }),
    createService: (data: Record<string, unknown>) =>
      req("/admin/services", { method: "POST", body: JSON.stringify(data) }),
    deleteService: (id: number) =>
      req(`/admin/services/${id}`, { method: "DELETE" }),
    updateTestimonial: (id: number, data: Record<string, unknown>) =>
      req(`/admin/testimonials/${id}`, { method: "PUT", body: JSON.stringify(data) }),
    createTestimonial: (data: Record<string, unknown>) =>
      req("/admin/testimonials", { method: "POST", body: JSON.stringify(data) }),
    deleteTestimonial: (id: number) =>
      req(`/admin/testimonials/${id}`, { method: "DELETE" }),
    updateProject: (id: number, data: Record<string, unknown>) =>
      req(`/admin/projects/${id}`, { method: "PUT", body: JSON.stringify(data) }),
    createProject: (data: Record<string, unknown>) =>
      req("/admin/projects", { method: "POST", body: JSON.stringify(data) }),
    deleteProject: (id: number) =>
      req(`/admin/projects/${id}`, { method: "DELETE" }),
    updateAbout: (data: Record<string, unknown>) =>
      req("/admin/about", { method: "PUT", body: JSON.stringify(data) }),
    updateContact: (data: Record<string, unknown>) =>
      req("/admin/contact", { method: "PUT", body: JSON.stringify(data) }),
  },
};
