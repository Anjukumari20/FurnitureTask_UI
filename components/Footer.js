"use client";

import Link from "next/link";
import { useState } from "react";
import { FiFacebook, FiInstagram, FiLinkedin, FiTwitter } from "react-icons/fi";
import styles from "./Footer.module.css";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.newsletterRow}`}>
        <div>
          <h3>Stay Updated with FurniBiz</h3>
          <p>Get updates on new arrivals, offers and more</p>
        </div>
        <form onSubmit={handleSubscribe} className={styles.newsletterForm}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-gold">Subscribe</button>
        </form>
        {subscribed && <p className={styles.subscribed}>Thanks for subscribing!</p>}
      </div>

      <div className={`container ${styles.mainGrid}`}>
        <div className={styles.col}>
          <div className={styles.logo}>Furni<span>Biz</span></div>
          <p>B2B Furniture Store</p>
          <p className={styles.desc}>
            We provide high quality furniture solutions for offices, industries, hotels, schools and institutions.
          </p>
          <div className={styles.social}>
            <Link href="#"><FiFacebook size={16} /></Link>
            <Link href="#"><FiInstagram size={16} /></Link>
            <Link href="#"><FiLinkedin size={16} /></Link>
            <Link href="#"><FiTwitter size={16} /></Link>
          </div>
        </div>

        <div className={styles.col}>
          <h4>Shop</h4>
          <Link href="/shop?category=Office Furniture">Office Furniture</Link>
          <Link href="/shop?category=Seating">Seating</Link>
          <Link href="/shop?category=Tables & Desks">Tables &amp; Desks</Link>
          <Link href="/shop?category=Storage">Storage</Link>
          <Link href="/shop?category=Workstation">Workstation</Link>
        </div>

        <div className={styles.col}>
          <h4>Company</h4>
          <Link href="/about">About Us</Link>
          <Link href="/faq">FAQs</Link>
          <Link href="/bulk-order">Bulk Orders &amp; Delivery</Link>
          <Link href="/careers">Careers</Link>
          <Link href="/contact">Contact Us</Link>
        </div>

        <div className={styles.col}>
          <h4>Policies</h4>
          <Link href="/policies/privacy">Privacy Policy</Link>
          <Link href="/policies/returns">Returns &amp; Refunds</Link>
          <Link href="/policies/terms">Terms of Service</Link>
          <Link href="/policies/shipping">Shipping Policy</Link>
        </div>
      </div>

      <div className={`container ${styles.bottomRow}`}>
        <span>© {new Date().getFullYear()} FurniBiz. All rights reserved.</span>
        <div className={styles.payments}>
          <span className={styles.payBadge}>VISA</span>
          <span className={styles.payBadge}>Mastercard</span>
          <span className={styles.payBadge}>UPI</span>
          <span className={styles.payBadge}>Razorpay</span>
        </div>
      </div>
    </footer>
  );
}
