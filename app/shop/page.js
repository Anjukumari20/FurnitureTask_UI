import { Suspense } from "react";
import ShopFilters from "@/components/shop/ShopFilters";
import ShopGrid from "@/components/shop/ShopGrid";
import Loader from "@/components/Loader";
import styles from "./shop.module.css";

export const metadata = {
  title: "Shop | FurniBiz",
};

export default function ShopPage() {
  return (
    <div className="container" style={{ paddingTop: 24, paddingBottom: 50 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Shop Office Furniture</h1>
          <p className="page-subtitle">Browse our full catalog of chairs, desks, storage and more</p>
        </div>
      </div>

      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <Suspense fallback={null}>
            <ShopFilters />
          </Suspense>
        </aside>
        <div className={styles.main}>
          <Suspense fallback={<Loader label="Loading products..." />}>
            <ShopGrid />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
