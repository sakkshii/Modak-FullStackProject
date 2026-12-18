
import type { CartItem } from '../types/cart';

interface CartProps {
  items: CartItem[];
  total: number;
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemove: (id: number) => void;
}

export default function Cart({
  items,
  total,
  onUpdateQuantity,
  onRemove
}: CartProps) {
  return (
    <section className="cart">
      <h2>Your Cart</h2>

      {items.length === 0 && <p>Your cart is empty.</p>}

      {items.map(({ product, quantity }) => (
        <div className="cart-item" key={product.product_id}>
          <h3>{product.product_name}</h3>

          <p>${product.price} each</p>

          <div className="quantity-controls">
            <button onClick={() =>
              onUpdateQuantity(product.product_id, quantity - 1)
            }>
              -
            </button>

            <span>{quantity}</span>

            <button onClick={() =>
              onUpdateQuantity(product.product_id, quantity + 1)
            }>
              +
            </button>

            <button onClick={() =>
              onRemove(product.product_id)
            }>
              Remove
            </button>
          </div>
        </div>
      ))}

      <h3>Total: ${total.toFixed(2)}</h3>
    </section>
  );
}
