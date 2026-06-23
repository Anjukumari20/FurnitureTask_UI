"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import Loader from "@/components/Loader";

export default function AccountDashboard() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/orders").then((r) => r.json()),
      fetch("/api/quotes").then((r) => r.json()),
    ])
      .then(([orderData, quoteData]) => {
        setOrders(orderData.orders || []);
        setQuotes(quoteData.quotes || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="page-title mb-1">Welcome, {user?.name}</h1>
      <p className="text-muted mb-3">Here&apos;s a quick overview of your account.</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 28 }}>
        <div className="card" style={{ padding: 18 }}>
          <div className="text-muted" style={{ fontSize: 12.5 }}>Total Orders</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: "var(--navy)" }}>{orders.length}</div>
        </div>
        <div className="card" style={{ padding: 18 }}>
          <div className="text-muted" style={{ fontSize: 12.5 }}>Active Quotes</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: "var(--navy)" }}>
            {quotes.filter((q) => !["converted_to_order", "rejected"].includes(q.status)).length}
          </div>
        </div>
        <div className="card" style={{ padding: 18 }}>
          <div className="text-muted" style={{ fontSize: 12.5 }}>Account Type</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "var(--navy)", textTransform: "capitalize" }}>
            {user?.role}
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: 20 }}>
        <div className="page-header" style={{ marginBottom: 14 }}>
          <h3>Recent Orders</h3>
          <Link href="/account/orders" className="text-gold" style={{ fontSize: 13, fontWeight: 600 }}>
            View all →
          </Link>
        </div>
        {orders.length === 0 ? (
          <p className="text-muted">No orders yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Order #</th>
                <th>Date</th>
                <th>Status</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 5).map((o) => (
                <tr key={o._id}>
                  <td>
                    <Link href={`/account/orders/${o._id}`} className="text-gold">
                      {o.orderNumber}
                    </Link>
                  </td>
                  <td>{new Date(o.createdAt).toLocaleDateString("en-IN")}</td>
                  <td>
                    <span className="badge badge-navy">{o.status.replace(/_/g, " ")}</span>
                  </td>
                  <td>₹{o.grandTotal?.toLocaleString("en-IN")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
