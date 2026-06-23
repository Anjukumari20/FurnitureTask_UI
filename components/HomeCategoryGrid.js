import Link from "next/link";
import styles from "./HomeCategoryGrid.module.css";

const CATEGORIES = [
  { name: "Office Chairs", image: "/images/categories/office-chairs.jpg", count: "120+ Products" },
  { name: "Workstations", image: "/images/categories/workstations.jpg", count: "80+ Products" },
  { name: "Office Tables", image: "/images/categories/office-tables.jpg", count: "150+ Products" },
  { name: "Storage Units", image: "/images/categories/storage-units.jpg", count: "60+ Products" },
  { name: "Sofas & Lounges", image: "/images/categories/sofas-lounges.jpg", count: "40+ Products" },
  { name: "Accessories", image: "/images/categories/accessories.jpg", count: "200+ Products" },
];

export default function HomeCategoryGrid() {
  return (
    <section className="section">
      <div className={styles.header}>
        <h2>Top Categories</h2>
        <Link href="/shop" className={styles.viewAll}>View all →</Link>
      </div>
      <div className={styles.grid}>
        {CATEGORIES.map((cat) => (
          <Link href={`/shop?category=${encodeURIComponent(cat.name)}`} key={cat.name} className={styles.item}>
            <div className={styles.imageWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={cat.image} alt={cat.name} />
            </div>
            <div className={styles.name}>{cat.name}</div>
            <div className={styles.count}>{cat.count}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}
