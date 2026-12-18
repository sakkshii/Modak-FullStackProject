
import type { OrderResponse } from './order';

export interface Admin {
  admin_id: number;
  name: string;
  email: string;
  role: 'OWNER' | 'ADMIN';
}

export interface AdminCredentials {
  email: string;
  password: string;
}

export type OrderStatus =
  | 'PENDING'
  | 'ACCEPTED'
  | 'PICKED_UP'
  | 'CANCELLED';

export interface AdminOrder extends OrderResponse {
  customer_id: number;
  accepted_by: number | null;
  created_at: string;
  accepted_at: string | null;
  order_status: OrderStatus;
}
