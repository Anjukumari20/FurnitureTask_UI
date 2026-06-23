"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Script from "next/script";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import EmptyState from "@/components/EmptyState";
import styles from "./checkout.module.css";

export default function CheckoutPage() {
  const { items, subtotal, clearCart, loaded } = useCart();
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [form, setForm] = useState({
    line1: "",
    line2: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
    phone: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login?redirect=/checkout");
    }
  }, [authLoading, user, router]);

  if (!loaded || authLoading) return null;

  if (items.length === 0) {
    return (
      <div className="container" style={{ paddingTop: 24, paddingBottom: 50 }}>
        <EmptyState title="Your cart is empty" ctaLabel="Go to Shop" ctaHref="/shop" />
      </div>
    );
  }

  const gst = Math.round(subtotal * 0.18);
  const shipping = subtotal > 5000 ? 0 : 199;
  const total = subtotal + gst + shipping;

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function placeOrder(paymentData = {}) {
    setPlacing(true);
    setError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ productId: i.productId, qty: i.qty })),
          shippingAddress: form,
          paymentMethod,
          ...paymentData,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Failed to place order");
        setPlacing(false);
        return;
      }
      clearCart();
      router.push(`/account/orders/${data.order._id}?success=1`);
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setPlacing(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.line1 || !form.city || !form.state || !form.pincode || !form.phone) {
      setError("Please fill all required address fields");
      return;
    }

    if (paymentMethod === "cod") {
      await placeOrder();
      return;
    }

    // Razorpay flow
    setPlacing(true);
    try {
      const orderRes = await fetch("/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: total }),
      });
      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        setError(orderData.message || "Could not start payment. Try Cash on Delivery instead.");
        setPlacing(false);
        return;
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderData.order.amount,
        currency: "INR",
        name: "FurniBiz",
        description: "Order Payment",
        order_id: orderData.order.id,
        prefill: {
          name: user?.name || "",
          email: user?.email || "",
          contact: form.phone,
        },
        theme: { color: "#1a2744" },
        handler: async function (response) {
          const verifyRes = await fetch("/api/payment/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(response),
          });
          const verifyData = await verifyRes.json();
          if (verifyData.valid) {
            await placeOrder({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
            });
          } else {
            setError("Payment verification failed. Please try again.");
            setPlacing(false);
          }
        },
        modal: {
          ondismiss: function () {
            setPlacing(false);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      setError("Could not start payment. Please try again.");
      setPlacing(false);
    }
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <div className="container" style={{ paddingTop: 24, paddingBottom: 50 }}>
        <h1 className="page-title mb-3">Checkout</h1>

        <form onSubmit={handleSubmit} className={styles.layout}>
          <div className={styles.formCol}>
            <div className="card" style={{ padding: 20 }}>
              <h3 className="mb-2">Shipping Address</h3>
              <div className="form-group">
                <label className="form-label">Address Line 1 *</label>
                <input className="form-input" name="line1" value={form.line1} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Address Line 2</label>
                <input className="form-input" name="line2" value={form.line2} onChange={handleChange} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">City *</label>
                  <input className="form-input" name="city" value={form.city} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label className="form-label">State *</label>
                  <input className="form-input" name="state" value={form.state} onChange={handleChange} required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Pincode *</label>
                  <input className="form-input" name="pincode" value={form.pincode} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone *</label>
                  <input className="form-input" name="phone" value={form.phone} onChange={handleChange} required />
                </div>
              </div>
            </div>

            <div className="card mt-2" style={{ padding: 20 }}>
              <h3 className="mb-2">Payment Method</h3>
              <label className={styles.payOption}>
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                />
                Cash on Delivery
              </label>
              <label className={styles.payOption}>
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === "razorpay"}
                  onChange={() => setPaymentMethod("razorpay")}
                />
                Pay Online (Razorpay - Cards, UPI, Netbanking)
              </label>
            </div>
          </div>

          <div className={`card ${styles.summary}`}>
            <h3 className="mb-2">Order Summary</h3>
            {items.map((item) => (
              <div key={item.productId} className={styles.summaryItem}>
                <span>{item.name} × {item.qty}</span>
                <span>₹{(item.price * item.qty).toLocaleString("en-IN")}</span>
              </div>
            ))}
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>₹{subtotal.toLocaleString("en-IN")}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>GST (18%)</span>
              <span>₹{gst.toLocaleString("en-IN")}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : `₹${shipping}`}</span>
            </div>
            <div className={`${styles.summaryRow} ${styles.totalRow}`}>
              <span>Total</span>
              <span>₹{total.toLocaleString("en-IN")}</span>
            </div>

            {error && <div className="alert alert-error mt-2">{error}</div>}

            <button type="submit" className="btn btn-gold btn-block mt-2" disabled={placing}>
              {placing ? <span className="spinner" /> : `Place Order · ₹${total.toLocaleString("en-IN")}`}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
