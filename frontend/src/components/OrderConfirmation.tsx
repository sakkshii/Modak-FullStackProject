
import type { OrderResponse } from '../types/order';

interface OrderConfirmationProps {
  order: OrderResponse;
  onContinue: () => void;
}

export default function OrderConfirmation({
  order,
  onContinue
}: OrderConfirmationProps) {
  return (
    <section className="order-confirmation">
      <h2>Order Submitted Successfully!</h2>

      <p>Order ID: MOD-{order.order_id}</p>

      <p>Status: {order.order_status}</p>

      <p>Pickup Date: {order.pickup_date}</p>

      <p>Pickup Time: {order.pickup_time}</p>

      <h3>
        Total: ${Number(order.total_amount).toFixed(2)}
      </h3>

      <p>
        Your order is waiting for approval.
        You will receive a confirmation email
        with payment instructions after acceptance.
      </p>

      <button onClick={onContinue}>
        Continue Shopping
      </button>
    </section>
  );
}
