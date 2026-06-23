'use client';
import Link from "next/link";
import styles from "./Hero.module.css";
import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <div className={styles.hero}>
      <div className={styles.text}>
        <h1>
          <TypeAnimation
            sequence={[
              "Premium Furniture",
                1000,
              "Modern Workspaces",
                1000,
              "Office Chairs",
                1000,
              "Business Furniture Solutions",
                1000,
              ]}
            speed={50}
          repeat={Infinity}
            />
        </h1>
        <p>Bulk orders. Best prices. Timely delivery.</p>
        <Link href="/shop" className="btn btn-primary">
          Explore Collection
        </Link>
      </div>
      <div className={styles.imageWrap}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hero/hero-banner.jpg" alt="Modern office furniture setup" />
      </div>
    </div>
  );
}
