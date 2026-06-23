import Link from "next/link";
import styles from "./CategoryNav.module.css";

const CATEGORIES = [
  "Office Furniture",
  "Seating",
  "Tables & Desks",
  "Storage",
  "Workstation",
  "Home Furniture",
  "Outdoor Furniture",
  "Accessories",
  "New Arrivals",
  "Best Sellers",
];

export default function CategoryNav() {
  return (
    <nav className={styles.nav}>
      <div className={styles.heading}>All Categories</div>
      <ul>
        {CATEGORIES.map((cat) => (
          <li key={cat}>
            <Link href={`/shop?category=${encodeURIComponent(cat)}`}>{cat}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
