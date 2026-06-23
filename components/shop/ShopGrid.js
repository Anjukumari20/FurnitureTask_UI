"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import Loader from "@/components/Loader";
import EmptyState from "@/components/EmptyState";
import styles from "./ShopGrid.module.css";

export default function ShopGrid() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams(searchParams.toString());
    fetch(`/api/products?${params.toString()}`)
      .then((res) => res.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [searchParams]);

  function setSort(value) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", value);
    router.push(`/shop?${params.toString()}`);
  }

  function goToPage(page) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", page);
    router.push(`/shop?${params.toString()}`);
  }

  if (loading) return <Loader label="Loading products..." />;

  if (!data || !data.products || data.products.length === 0) {
    return (
      <EmptyState
        title="No products found"
        subtitle="Try adjusting your filters or search term."
        ctaLabel="Clear filters"
        ctaHref="/shop"
      />
    );
  }

  const currentSort = searchParams.get("sort") || "newest";

  return (
    <div>
      <div className={styles.toolbar}>
        <span className="text-muted">{data.total} products found</span>
        <select
          className="form-select"
          style={{ width: 200 }}
          value={currentSort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="newest">Newest First</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      <div className={styles.grid}>
        {data.products.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>

      {data.pages > 1 && (
        <div className={styles.pagination}>
          {Array.from({ length: data.pages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              className={p === data.page ? styles.activePage : styles.page}
              onClick={() => goToPage(p)}
            >
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
