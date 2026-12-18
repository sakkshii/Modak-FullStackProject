
export interface OrderProduct {
  product_id: number;
  quantity: number;
}

export interface OrderCreate {
  name: string;
  email: string;
  phone: string | null;
  address: string | null;
  pickup_date: string;
  pickup_time: string;
  items: OrderProduct[];
}

export interface OrderResponse {
  order_id: number;
  total_amount: string;
  order_status: string;
  pickup_date: string;
  pickup_time: string;
}
