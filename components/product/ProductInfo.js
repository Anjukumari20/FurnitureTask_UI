"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiHeart, FiShoppingCart, FiFileText } from "react-icons/fi";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import styles from "./ProductInfo.module.css";

export default function ProductInfo({ product }) {
  const { addItem } = useCart();
  const { toggle, isWishlisted } = useWishlist();
  const router = useRouter();

  const [qty, setQty] = useState(product.moq || 1);
  const wished = isWishlisted(product._id);
  const hasDiscount = product.discountPrice > 0 && product.discountPrice < product.price;
  const displayPrice = hasDiscount ? product.discountPrice : product.price;

  function handleAddToCart() {
    addItem(product, qty);
  }

  function handleBuyNow() {
    addItem(product, qty);
    router.push("/cart");
  }

  return (
    <div className={styles.wrap}>
      <span className="badge badge-navy">{product.category}</span>
      <h1 className={styles.name}>{product.name}</h1>
      <div className={styles.meta}>
        <span>SKU: {product.sku}</span>
        <span>•</span>
        <span>Brand: {product.brand}</span>
        <span>•</span>
        <span>★ {product.rating} ({product.numReviews} reviews)</span>
      </div>

      <div className={styles.priceRow}>
        <span className={styles.price}>₹{displayPrice.toLocaleString("en-IN")}</span>
        {hasDiscount && (
          <span className="line-through text-muted">₹{product.price.toLocaleString("en-IN")}</span>
        )}
        {hasDiscount && (
          <span className="badge badge-success">
            {Math.round(((product.price - product.discountPrice) / product.price) * 100)}% OFF
          </span>
        )}
      </div>

      <p className={styles.desc}>{product.description}</p>

      <div className={styles.infoGrid}>
        <div>
          <span className={styles.infoLabel}>Min. Order Qty</span>
          <span className={styles.infoValue}>{product.moq} units</span>
        </div>
        <div>
          <span className={styles.infoLabel}>Lead Time</span>
          <span className={styles.infoValue}>{product.leadTime}</span>
        </div>
        <div>
          <span className={styles.infoLabel}>Stock</span>
          <span className={styles.infoValue}>{product.stock > 0 ? `${product.stock} available` : "Out of stock"}</span>
        </div>
      </div>

      <div className={styles.qtyRow}>
        <span className={styles.infoLabel}>Quantity</span>
        <div className={styles.qtyControl}>
          <button onClick={() => setQty((q) => Math.max(product.moq || 1, q - 1))}>−</button>
          <input
            type="number"
            value={qty}
            min={product.moq || 1}
            onChange={(e) => setQty(Math.max(product.moq || 1, Number(e.target.value) || 1))}
          />
          <button onClick={() => setQty((q) => q + 1)}>+</button>
        </div>
      </div>

      <div className={styles.actions}>
        <button className="btn btn-gold" onClick={handleAddToCart}>
          <FiShoppingCart size={16} /> Add to Cart
        </button>
        <button className="btn btn-primary" onClick={handleBuyNow}>
          Buy Now
        </button>
        <button
          className={`btn btn-outline ${styles.wishBtn}`}
          onClick={() => toggle(product._id)}
        >
          <FiHeart size={16} fill={wished ? "#c89b3c" : "none"} />
        </button>
      </div>

      <a href="/bulk-order" className={styles.rfqLink}>
        <FiFileText size={15} /> Need a bulk quote? Request RFQ →
      </a>
    </div>
  );
}
