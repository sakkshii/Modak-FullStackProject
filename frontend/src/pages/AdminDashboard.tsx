
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import type {
  Admin,
  AdminOrder,
  OrderStatus
} from '../types/admin';

import {
  getCurrentAdmin,
  getOrders,
  logoutAdmin
} from '../services/adminService';

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [admin, setAdmin] = useState<Admin | null>(null);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [filter, setFilter] =
    useState<OrderStatus | 'ALL'>('ALL');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Check admin authentication
  useEffect(() => {
    getCurrentAdmin()
      .then(setAdmin)
      .catch(() =>
        navigate('/admin/login', { replace: true })
      );
  }, [navigate]);

  // Fetch orders whenever the filter changes
  useEffect(() => {
    if (!admin) return;

    let active = true;

    setLoading(true);
    setError('');

    getOrders(filter === 'ALL' ? undefined : filter)
      .then((data) => {
        if (active) setOrders(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [admin, filter]);

  // Logout
  async function handleLogout() {
    try {
      await logoutAdmin();
      navigate('/admin/login', { replace: true });
    } catch {
      setError('Unable to log out. Please try again.');
    }
  }

  if (!admin) {
    return <p>Checking authentication...</p>;
  }

  return (
    <main className="admin-dashboard">
      <header className="admin-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Welcome, {admin.name} ({admin.role})</p>
        </div>

        <button onClick={handleLogout}>
          Logout
        </button>
      </header>

      <section>
        <h2>Customer Orders</h2>

        <select
          value={filter}
          onChange={(e) =>
            setFilter(e.target.value as OrderStatus | 'ALL')
          }
        >
          <option value="ALL">All Orders</option>
          <option value="PENDING">Pending</option>
          <option value="ACCEPTED">Accepted</option>
          <option value="PICKED_UP">Picked Up</option>
          <option value="CANCELLED">Cancelled</option>
        </select>

        {loading && <p>Loading orders...</p>}

        {error && (
          <p className="error-message">{error}</p>
        )}

        {!loading && !error && (
          <div className="table-container">
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer ID</th>
                  <th>Pickup Date</th>
                  <th>Pickup Time</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr key={order.order_id}>
                    <td>MOD-{order.order_id}</td>
                    <td>{order.customer_id}</td>
                    <td>{order.pickup_date}</td>
                    <td>{order.pickup_time}</td>
                    <td>
                      ${Number(order.total_amount).toFixed(2)}
                    </td>
                    <td>{order.order_status}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {orders.length === 0 && (
              <p>No orders found.</p>
            )}
          </div>
        )}
      </section>
    </main>
  );
}
