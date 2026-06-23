 import styles from "./TopBar.module.css";

export default function TopBar() {
  return (
    <div className={styles.topbar}>
      <div className={`container ${styles.inner}`}>
        <span>B2B Furniture Solutions For Your Business</span>
        <div className={styles.right}>
          <span>Need Help? +91 98765 43210</span>
          <span className={styles.divider}>|</span>
          <span>support@furnibiz.com</span>
        </div>
      </div>
    </div>
  );
}
 