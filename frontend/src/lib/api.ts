const API_BASE_URL = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env?.VITE_API_BASE_URL || '/api';

const request = async <T>(path: string, init?: RequestInit): Promise<T> => {
  const response = await fetch(`${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.json() as Promise<T>;
};

export const authApi = {
  login: (payload: { email: string; password: string }) => request<{ token: string; user: { id: number; email: string; name: string; role: string } }>('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  signup: (payload: { email: string; password: string; name: string; role: string }) => request<{ token: string; user: { id: number; email: string; name: string; role: string } }>('/auth/signup', { method: 'POST', body: JSON.stringify(payload) }),
};

export const dashboardApi = {
  get: () => request<{ revenue: number; expenses: number; profit: number; orders: number; customers: number; inventory: number; growth: number; tasks: number; pendingApprovals: number; lowStock: number }>('/dashboard'),
};

export const customersApi = {
  list: () => request<Array<{ id: number; name: string; email: string; company?: string; tag: string; spend: number }> >('/customers'),
  create: (payload: Record<string, unknown>) => request('/customers', { method: 'POST', body: JSON.stringify(payload) }),
};

export const ordersApi = {
  list: () => request<Array<{ id: string; customer_name: string; status: string; total: number; notes?: string }> >('/orders'),
  create: (payload: Record<string, unknown>) => request('/orders', { method: 'POST', body: JSON.stringify(payload) }),
};

export const inventoryApi = {
  list: () => request<Array<{ id: number; name: string; sku: string; stock: number; category: string; supplier?: string }>>('/inventory'),
  create: (payload: Record<string, unknown>) => request('/inventory', { method: 'POST', body: JSON.stringify(payload) }),
};

export const financeApi = {
  list: () => request<Array<{ id: number; type: string; amount: number; description?: string }>>('/finance'),
  create: (payload: Record<string, unknown>) => request('/finance', { method: 'POST', body: JSON.stringify(payload) }),
};

export const aiApi = {
  list: () => request<Array<{ agent: string; status: string; recommendation: string }>>('/ai-employees'),
};

export const notificationsApi = {
  list: () => request<Array<{ id: number; title: string; message: string; severity: string }>>('/notifications'),
  create: (payload: Record<string, unknown>) => request('/notifications', { method: 'POST', body: JSON.stringify(payload) }),
};

export const reportsApi = {
  list: () => request('/reports'),
  create: (payload: Record<string, unknown>) => request('/reports', { method: 'POST', body: JSON.stringify(payload) }),
};

export const marketingApi = {
  list: () => request('/marketing'),
  create: (payload: Record<string, unknown>) => request('/marketing', { method: 'POST', body: JSON.stringify(payload) }),
};

export const workflowApi = {
  run: (payload: Record<string, unknown>) => request('/workflow', { method: 'POST', body: JSON.stringify(payload) }),
};
