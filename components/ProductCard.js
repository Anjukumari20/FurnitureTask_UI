"use client";

import Link from "next/link";
import { FiHeart } from "react-icons/fi";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const { toggle, isWishlisted } = useWishlist();

  const wished = isWishlisted(product._id);
  const hasDiscount = product.discountPrice > 0 && product.discountPrice < product.price;
  const displayPrice = hasDiscount ? product.discountPrice : product.price;
  const image = product.images?.[0] || "/images/products/placeholder.jpg";

  return (
    <div className={`card card-hover ${styles.card}`}>
      <button
        className={styles.wishBtn}
        onClick={(e) => {
          e.preventDefault();
          toggle(product._id);
        }}
        aria-label="Toggle wishlist"
      >
        <FiHeart size={16} fill={wished ? "#c89b3c" : "none"} color={wished ? "#c89b3c" : "#6b7280"} />
      </button>

      <Link href={`/product/${product.slug}`} className={styles.imageLink}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt={product.name} className={styles.image} />
      </Link>

      <div className={styles.body}>
        <Link href={`/product/${product.slug}`} className={styles.name}>
          {product.name}
        </Link>
        <div className={styles.priceRow}>
          <span className={styles.price}>₹{displayPrice.toLocaleString("en-IN")}</span>
          {hasDiscount && <span className="line-through text-muted">₹{product.price.toLocaleString("en-IN")}</span>}
        </div>
        <div className={styles.moq}>Min. Order: {product.moq} unit{product.moq > 1 ? "s" : ""}</div>

        <button
          className="btn btn-gold btn-sm btn-block mt-1"
          onClick={() => addItem(product, product.moq || 1)}
        >
          Add to Quote
        </button>
      </div>
    </div>
  );
}
