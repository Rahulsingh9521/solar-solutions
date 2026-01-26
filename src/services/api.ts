import { api as sharedApi, buildUrl } from "@/shared/api-routes";

export const apiConfig = sharedApi;
export { buildUrl };

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "An error occurred" }));
    throw new Error(error.message || response.statusText);
  }
  return response.json();
}

export const api = {
  get: async <T>(url: string): Promise<T> => {
    const res = await fetch(url);
    return handleResponse<T>(res);
  },
  post: async <T>(url: string, data: any): Promise<T> => {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse<T>(res);
  },
  put: async <T>(url: string, data: any): Promise<T> => {
    const res = await fetch(url, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse<T>(res);
  },
  delete: async <T>(url: string): Promise<T> => {
    const res = await fetch(url, { method: "DELETE" });
    return handleResponse<T>(res);
  }
};
