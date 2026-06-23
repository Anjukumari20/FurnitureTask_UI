"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import styles from "./bulk-order.module.css";

export default function BulkOrderPage() {
  const { items } = useCart();

  const [form, setForm] = useState({
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    productRequirement: "",
    quantity: "",
    budget: "",
  });
  const [submitted, setSubmitted] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Failed to submit request");
        setLoading(false);
        return;
      }
      setSubmitted(data.quote);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="container" style={{ paddingTop: 24, paddingBottom: 60 }}>
        <div className={`card ${styles.successBox}`}>
          <h2 className="mb-1">Request Submitted!</h2>
          <p className="text-muted mb-2">
            Your quote reference number is <strong>{submitted.quoteNumber}</strong>. Our sales team
            will review your requirement and get back to you within 24-48 hours.
          </p>
          <a href="/" className="btn btn-primary">Back to Home</a>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: 24, paddingBottom: 60 }}>
      <div className={styles.header}>
        <h1 className="page-title">Bulk Order Request</h1>
        <p className="page-subtitle">
          Get special pricing for bulk furniture purchases. Fill out the form below and our sales
          team will prepare a custom quote for your business.
        </p>
      </div>

      <div className={styles.layout}>
        <form onSubmit={handleSubmit} className={`card ${styles.form}`}>
          {error && <div className="alert alert-error">{error}</div>}

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Company Name *</label>
              <input className="form-input" name="companyName" value={form.companyName} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Contact Person *</label>
              <input className="form-input" name="contactPerson" value={form.contactPerson} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Email *</label>
              <input type="email" className="form-input" name="email" value={form.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Phone *</label>
              <input className="form-input" name="phone" value={form.phone} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Product Requirement *</label>
            <textarea
              className="form-textarea"
              name="productRequirement"
              rows={4}
              placeholder="Describe what you need e.g. 50 ergonomic office chairs, 20 workstations..."
              value={form.productRequirement}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Quantity *</label>
              <input type="number" className="form-input" name="quantity" value={form.quantity} onChange={handleChange} required min={1} />
            </div>
            <div className="form-group">
              <label className="form-label">Estimated Budget</label>
              <input className="form-input" name="budget" placeholder="e.g. ₹2,00,000 - ₹5,00,000" value={form.budget} onChange={handleChange} />
            </div>
          </div>

          <button type="submit" className="btn btn-gold btn-block mt-2" disabled={loading}>
            {loading ? <span className="spinner" /> : "Submit Quote Request"}
          </button>
        </form>

        <div className={styles.sidebar}>
          <div className="card" style={{ padding: 18 }}>
            <h4 className="mb-2">Why Bulk Order with Us?</h4>
            <ul className={styles.benefitsList}>
              <li>Special B2B pricing on volume orders</li>
              <li>Dedicated account manager</li>
              <li>Flexible payment terms for corporates</li>
              <li>Pan-India delivery &amp; installation support</li>
              <li>GST invoicing for all transactions</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
