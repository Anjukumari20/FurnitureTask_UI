import { FiUsers, FiPackage, FiClock, FiHeadphones } from "react-icons/fi";
import styles from "./WhyChooseUs.module.css";

const STATS = [
  { icon: FiUsers, value: "1000+", label: "Happy Business Clients" },
  { icon: FiPackage, value: "5000+", label: "Products" },
  { icon: FiClock, value: "98%", label: "On-time Delivery" },
  { icon: FiHeadphones, value: "24/7", label: "Dedicated Support" },
];

export default function WhyChooseUs() {
  return (
    <section className={styles.wrap}>
      <h2 className={styles.title}>Why Businesses Choose FurniBiz?</h2>
      <div className={styles.grid}>
        {STATS.map((s) => (
          <div className={styles.item} key={s.label}>
            <s.icon size={26} className={styles.icon} />
            <div className={styles.value}>{s.value}</div>
            <div className={styles.label}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
