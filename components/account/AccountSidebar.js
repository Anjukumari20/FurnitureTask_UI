"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import styles from "./AccountSidebar.module.css";

const LINKS = [
  { href: "/account", label: "Dashboard" },
  { href: "/account/orders", label: "My Orders" },
  { href: "/account/quotes", label: "My Quotes" },
];

export default function AccountSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <div className={styles.wrap}>
      <div className={styles.userInfo}>
        <div className={styles.avatar}>{user?.name?.[0]?.toUpperCase() || "U"}</div>
        <div>
          <div className={styles.name}>{user?.name}</div>
          <div className={styles.email}>{user?.email}</div>
        </div>
      </div>
      <nav className={styles.nav}>
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={pathname === link.href ? styles.activeLink : styles.link}
          >
            {link.label}
          </Link>
        ))}
        <button onClick={logout} className={styles.logout}>
          Logout
        </button>
      </nav>
    </div>
  );
}
