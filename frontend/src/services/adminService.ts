
import type {
  Admin,
  AdminCredentials,
  AdminOrder,
  OrderStatus
} from '../types/admin';

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`/api/admin${path}`, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    }
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);

    throw new Error(
      typeof error?.detail === 'string'
        ? error.detail
        : `Request failed (${response.status})`
    );
  }

  return response.json();
}

export function loginAdmin(
  credentials: AdminCredentials
): Promise<Admin> {
  return request<Admin>('/login', {
    method: 'POST',
    body: JSON.stringify(credentials)
  });
}

export function getCurrentAdmin(): Promise<Admin> {
  return request<Admin>('/me');
}

export function logoutAdmin(): Promise<{ message: string }> {
  return request('/logout', {
    method: 'POST'
  });
}

export function getOrders(
  status?: OrderStatus
): Promise<AdminOrder[]> {
  const query = status ? `?status=${status}` : '';

  return request<AdminOrder[]>(`/orders${query}`);
}
