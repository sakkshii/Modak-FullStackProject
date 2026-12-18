
import { useState } from 'react';
import type { FormEvent } from 'react';

import type { CartItem } from '../types/cart';
import type { OrderCreate } from '../types/order';

interface CheckoutProps {
  items: CartItem[];
  total: number;
  onSubmit: (order: OrderCreate) => void;
  submitting: boolean;
  error: string;
}

export default function Checkout({
  items,
  total,
  onSubmit,
  submitting,
  error
}: CheckoutProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [policyAccepted, setPolicyAccepted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if ( submitting ||
            !policyAccepted ||
            items.length === 0
            ) return;
            
    const order: OrderCreate = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim() || null,
      address: address.trim() || null,
      pickup_date: pickupDate,
      pickup_time: pickupTime,
      items: items.map((item) => ({
        product_id: item.product.product_id,
        quantity: item.quantity
      }))
    };

    onSubmit(order);
  }

  return (
    <section className="checkout">
      <h2>Checkout</h2>

      <form onSubmit={handleSubmit}>
        <label>
          Full Name *
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={100}
            required
          />
        </label>

        <label>
          Email *
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label>
          Phone Number
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            maxLength={20}
          />
        </label>

        <label>
          Address
          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            maxLength={255}
          />
        </label>

        <label>
          Pickup Date *
          <input
            type="date"
            value={pickupDate}
            onChange={(e) => setPickupDate(e.target.value)}
            required
          />
        </label>

        <label>
          Pickup Time *
          <input
            type="time"
            value={pickupTime}
            onChange={(e) => setPickupTime(e.target.value)}
            required
          />
        </label>

        <div className="order-policy">
          <h3>Order Policy</h3>

          <p>Orders are pickup only.</p>
          <p>Payment is required after order approval.</p>
          <p>
            Customer-requested cancellations after payment
            are non-refundable, except where required by law.
          </p>

          <label className="policy-checkbox">
            <input
              type="checkbox"
              checked={policyAccepted}
              onChange={(e) =>
                setPolicyAccepted(e.target.checked)
              }
              required
            />
            I agree to the order policy.
          </label>
        </div>

        <h3>Estimated Total: ${total.toFixed(2)}</h3>

        
        {error && (
        <p className="error-message" role="alert">
            {error}
        </p>
        )}
        <button
        type="submit"
        disabled={
            submitting ||
            !policyAccepted ||
            items.length === 0
        }
        >
        {submitting ? 'Placing Order...' : 'Place Order'}
        </button>

      </form>
    </section>
  );
}
