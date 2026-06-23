import { FiTag, FiPackage, FiFileText, FiShield, FiTruck } from "react-icons/fi";
import styles from "./FeatureStrip.module.css";

const FEATURES = [
  { icon: FiTag, title: "Exclusive B2B Pricing", subtitle: "Best prices for businesses" },
  { icon: FiPackage, title: "Bulk Order Discounts", subtitle: "More quantity, more savings" },
  { icon: FiFileText, title: "GST Invoices", subtitle: "100% GST compliant" },
  { icon: FiShield, title: "Secure Payments", subtitle: "Multiple payment options" },
  { icon: FiTruck, title: "Fast & Reliable Delivery", subtitle: "Pan India shipping" },
];

export default function FeatureStrip() {
  return (
    <div className={styles.strip}>
      {FEATURES.map((f) => (
        <div className={styles.item} key={f.title}>
          <f.icon size={22} className={styles.icon} />
          <div>
            <div className={styles.title}>{f.title}</div>
            <div className={styles.subtitle}>{f.subtitle}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
