"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./ShopFilters.module.css";

const CATEGORIES = [
  "Office Chairs",
  "Executive Chairs",
  "Ergonomic Chairs",
  "Visitor Chairs",
  "Workstations",
  "Desks",
  "Standing Desks",
  "Meeting Tables",
  "Conference Tables",
  "Reception Furniture",
  "Office Sofas",
  "Storage Cabinets",
  "Filing Systems",
  "Acoustic Booths",
  "Accessories",
];

const MATERIALS = ["Wood", "Metal", "Fabric", "Leather", "Mesh", "Glass", "Plastic"];

export default function ShopFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");

  const activeCategory = searchParams.get("category");
  const activeMaterial = searchParams.get("material");

  function updateParam(key, value) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.delete("page");
    router.push(`/shop?${params.toString()}`);
  }

  function applyPriceFilter() {
    const params = new URLSearchParams(searchParams.toString());
    if (minPrice) params.set("minPrice", minPrice);
    else params.delete("minPrice");
    if (maxPrice) params.set("maxPrice", maxPrice);
    else params.delete("maxPrice");
    params.delete("page");
    router.push(`/shop?${params.toString()}`);
  }

  function clearAll() {
    setMinPrice("");
    setMaxPrice("");
    router.push("/shop");
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.headerRow}>
        <h4>Filters</h4>
        <button onClick={clearAll} className={styles.clear}>
          Clear all
        </button>
      </div>

      <div className={styles.group}>
        <div className={styles.groupTitle}>Category</div>
        <ul className={styles.list}>
          <li
            className={!activeCategory ? styles.active : ""}
            onClick={() => updateParam("category", null)}
          >
            All Categories
          </li>
          {CATEGORIES.map((cat) => (
            <li
              key={cat}
              className={activeCategory === cat ? styles.active : ""}
              onClick={() => updateParam("category", cat)}
            >
              {cat}
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.group}>
        <div className={styles.groupTitle}>Price Range (₹)</div>
        <div className={styles.priceRow}>
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="form-input"
          />
          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="form-input"
          />
        </div>
        <button onClick={applyPriceFilter} className="btn btn-outline btn-sm btn-block mt-1">
          Apply
        </button>
      </div>

      <div className={styles.group}>
        <div className={styles.groupTitle}>Material</div>
        <ul className={styles.list}>
          {MATERIALS.map((m) => (
            <li
              key={m}
              className={activeMaterial === m ? styles.active : ""}
              onClick={() => updateParam("material", activeMaterial === m ? null : m)}
            >
              {m}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
