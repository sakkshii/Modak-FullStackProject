
import type {
  OrderCreate,
  OrderResponse
} from '../types/order';

export async function createOrder(
  order: OrderCreate
): Promise<OrderResponse> {
  const response = await fetch('/api/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(order)
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);

    throw new Error(
      typeof error?.detail === 'string'
        ? error.detail
        : 'Unable to place order. Please check your information.'
    );
  }

  return response.json();
}
