"use client";

import { useState } from "react";
import Link from "next/link";
import ProductCard from "./ProductCard";
import styles from "./BestSellingSection.module.css";

export default function BestSellingSection({ bestSellers, newArrivals, topRated }) {
  const [tab, setTab] = useState("best");

  const tabData = {
    best: bestSellers,
    new: newArrivals,
    top: topRated,
  };

  const activeProducts = tabData[tab] || [];

  return (
    <section className="section">
      <div className={styles.header}>
        <h2>Best Selling Products</h2>
        <div className={styles.tabs}>
          <button className={tab === "best" ? styles.activeTab : styles.tab} onClick={() => setTab("best")}>
            Best Selling
          </button>
          <button className={tab === "new" ? styles.activeTab : styles.tab} onClick={() => setTab("new")}>
            New Arrivals
          </button>
          <button className={tab === "top" ? styles.activeTab : styles.tab} onClick={() => setTab("top")}>
            Top Rated
          </button>
        </div>
        <Link href="/shop" className={styles.viewAll}>View all →</Link>
      </div>

      {activeProducts.length === 0 ? (
        <p className="text-muted" style={{ padding: "30px 0" }}>
          No products yet. Add some from the Admin Panel to see them here.
        </p>
      ) : (
        <div className={styles.grid}>
          {activeProducts.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}
