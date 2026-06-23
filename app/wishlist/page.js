"use client";

import { useEffect, useState } from "react";
import { useWishlist } from "@/context/WishlistContext";
import ProductCard from "@/components/ProductCard";
import EmptyState from "@/components/EmptyState";
import Loader from "@/components/Loader";

export default function WishlistPage() {
  const { ids, loaded } = useWishlist();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!loaded) return;
    if (ids.length === 0) {
      setProducts([]);
      setLoading(false);
      return;
    }
    Promise.all(ids.map((id) => fetch(`/api/products/${id}`).then((r) => (r.ok ? r.json() : null))))
      .then((results) => {
        setProducts(results.filter(Boolean).map((r) => r.product));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [ids, loaded]);

  if (!loaded || loading) return <Loader label="Loading wishlist..." />;

  if (products.length === 0) {
    return (
      <div className="container" style={{ paddingTop: 24, paddingBottom: 50 }}>
        <EmptyState
          title="Your wishlist is empty"
          subtitle="Save products you like and come back to them anytime."
          ctaLabel="Continue Shopping"
          ctaHref="/shop"
        />
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: 24, paddingBottom: 50 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">My Wishlist</h1>
          <p className="page-subtitle">{products.length} item(s) saved</p>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
        {products.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
    </div>
  );
}
