import { useEffect, useState, useRef } from 'react';

import type { Product } from '../types/product';
import type {
  OrderCreate,
  OrderResponse  
} from '../types/order';

import { getProducts } from '../services/productService';
import { createOrder } from '../services/orderService';

import { useCart } from '../hooks/useCart';

import ProductCard from '../components/ProductCard';
import Cart from '../components/Cart';
import Checkout from '../components/checkout';
import OrderConfirmation from '../components/OrderConfirmation';

import '../App.css';

function CustomerPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [orderError, setOrderError] = useState('');

  const [confirmedOrder, setConfirmedOrder] =
    useState<OrderResponse | null>(null);

  const submissionLock = useRef(false);

  const {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    total,
    clearCart
  } = useCart();

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(() => setError('Unable to load products'))
      .finally(() => setLoading(false));
  }, []);

  async function handleCheckout(order: OrderCreate) {
    if (submissionLock.current) return;

    submissionLock.current = true;
    setSubmitting(true);
    setOrderError('');

    try {
      const result = await createOrder(order);

      setConfirmedOrder(result);
      clearCart();

    } catch (err) {
      setOrderError(
        err instanceof Error
          ? err.message
          : 'Something went wrong'
      );

    } finally {
      setSubmitting(false);
      submissionLock.current = false;
    }
  }

  if (loading) return <p>Loading Modaks...</p>;

  if (error) return <p>{error}</p>;

  if (confirmedOrder) {
    return (
      <main>
        <OrderConfirmation
          order={confirmedOrder}
          onContinue={() => setConfirmedOrder(null)}
        />
      </main>
    );
  }

  return (
    <main>
      <h1>Modak</h1>
      <p>Choose your favorite Modak flavors</p>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.product_id}
            product={product}
            onAddToCart={(product) => {
              if (!submissionLock.current) {
                addToCart(product);
              }
            }}
          />
        ))}
      </div>

      <Cart
        items={cart}
        total={total}
        onUpdateQuantity={(id, quantity) => {
          if (!submissionLock.current) {
            updateQuantity(id, quantity);
          }
        }}
        onRemove={(id) => {
          if (!submissionLock.current) {
            removeFromCart(id);
          }
        }}
      />

      {cart.length > 0 && (
        <Checkout
          items={cart}
          total={total}
          onSubmit={handleCheckout}
          submitting={submitting}
          error={orderError}
        />
      )}
    </main>
  );
}

export default CustomerPage;
