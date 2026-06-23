"use client";

import Link from "next/link";
import { FiTrash2 } from "react-icons/fi";
import { useCart } from "@/context/CartContext";
import EmptyState from "@/components/EmptyState";
import styles from "./cart.module.css";

export default function CartPage() {
  const { items, updateQty, removeItem, subtotal, loaded } = useCart();

  if (!loaded) return null;

  if (items.length === 0) {
    return (
      <div className="container" style={{ paddingTop: 24, paddingBottom: 50 }}>
        <EmptyState
          title="Your cart is empty"
          subtitle="Browse our catalog and add products to get started."
          ctaLabel="Continue Shopping"
          ctaHref="/shop"
        />
      </div>
    );
  }

  const gst = Math.round(subtotal * 0.18);
  const shipping = subtotal > 5000 ? 0 : 199;
  const total = subtotal + gst + shipping;

  return (
    <div className="container" style={{ paddingTop: 24, paddingBottom: 50 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Shopping Cart</h1>
          <p className="page-subtitle">{items.length} item(s) in your cart</p>
        </div>
      </div>

      <div className={styles.layout}>
        <div className={styles.itemsList}>
          {items.map((item) => (
            <div className={`card ${styles.item}`} key={item.productId}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image} alt={item.name} className={styles.itemImage} />
              <div className={styles.itemBody}>
                <span className={styles.itemName}>{item.name}</span>
                <span className="text-muted" style={{ fontSize: 12.5 }}>
                  ₹{item.price.toLocaleString("en-IN")} / unit · Min order: {item.moq}
                </span>
              </div>
              <div className={styles.qtyControl}>
                <button onClick={() => updateQty(item.productId, item.qty - 1)}>−</button>
                <input
                  type="number"
                  value={item.qty}
                  min={item.moq}
                  onChange={(e) => updateQty(item.productId, Number(e.target.value) || item.moq)}
                />
                <button onClick={() => updateQty(item.productId, item.qty + 1)}>+</button>
              </div>
              <div className={styles.itemTotal}>₹{(item.price * item.qty).toLocaleString("en-IN")}</div>
              <button className={styles.removeBtn} onClick={() => removeItem(item.productId)}>
                <FiTrash2 size={16} />
              </button>
            </div>
          ))}
        </div>

        <div className={`card ${styles.summary}`}>
          <h3 className="mb-2">Order Summary</h3>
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
          <Link href="/checkout" className="btn btn-gold btn-block mt-2">
            Proceed to Checkout
          </Link>
          <Link href="/shop" className="btn btn-outline btn-block mt-1">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
