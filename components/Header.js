"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiSearch,
  FiHeart,
  FiShoppingCart,
  FiUser,
  FiChevronDown,
  FiMenu,
  FiX,
  FiFileText,
} from "react-icons/fi";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import styles from "./Header.module.css";

const CATEGORIES = [
  "All Categories",
  "Office Chairs",
  "Workstations",
  "Desks",
  "Storage Cabinets",
  "Office Sofas",
  "Reception Furniture",
  "Accessories",
];

export default function Header() {
  const [category, setCategory] = useState("All Categories");
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const router = useRouter();
  const { user, logout } = useAuth();
  const { count: cartCount } = useCart();
  const { count: wishlistCount } = useWishlist();

  const accountRef = useRef(null);
  const categoryRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setAccountOpen(false);
      }
      if (categoryRef.current && !categoryRef.current.contains(e.target)) {
        setCategoryOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchTerm) params.set("search", searchTerm);
    if (category !== "All Categories") params.set("category", category);
    router.push(`/shop?${params.toString()}`);
  };

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoMain}>Furni<span className={styles.logoAccent}>Biz</span></span>
          <span className={styles.logoSub}>B2B Furniture Store</span>
        </Link>

        <form className={styles.searchForm} onSubmit={handleSearch}>
          <div className={styles.categorySelect} ref={categoryRef}>
            <button
              type="button"
              className={styles.categoryBtn}
              onClick={() => setCategoryOpen((o) => !o)}
            >
              {category} <FiChevronDown size={14} />
            </button>
            {categoryOpen && (
              <ul className={styles.categoryDropdown}>
                {CATEGORIES.map((cat) => (
                  <li
                    key={cat}
                    onClick={() => {
                      setCategory(cat);
                      setCategoryOpen(false);
                    }}
                  >
                    {cat}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <input
            type="text"
            placeholder="Search for products, categories, brands..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
          <button type="submit" className={styles.searchBtn} aria-label="Search">
            <FiSearch size={18} />
          </button>
        </form>

        <div className={styles.actions}>
          <Link href="/bulk-order" className={styles.actionItem}>
            <FiFileText size={20} />
            <span>Quick Order</span>
          </Link>

          <Link href="/account/quotes" className={styles.actionItem}>
            <div className={styles.iconWrap}>
              <FiFileText size={20} />
            </div>
            <span>Quote List</span>
          </Link>

          <Link href="/wishlist" className={styles.actionItem}>
            <div className={styles.iconWrap}>
              <FiHeart size={20} />
              {wishlistCount > 0 && <span className={styles.badge}>{wishlistCount}</span>}
            </div>
            <span>Wishlist</span>
          </Link>

          <Link href="/cart" className={styles.actionItem}>
            <div className={styles.iconWrap}>
              <FiShoppingCart size={20} />
              {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
            </div>
            <span>Cart</span>
          </Link>

          <div className={styles.accountWrap} ref={accountRef}>
            <button
              type="button"
              className={styles.actionItem}
              onClick={() => setAccountOpen((o) => !o)}
            >
              <div className={styles.iconWrap}>
                <FiUser size={20} />
              </div>
              <span>{user ? `Hi, ${user.name.split(" ")[0]}` : "Login"}</span>
            </button>
            {accountOpen && (
              <div className={styles.accountDropdown}>
                {user ? (
                  <>
                    <Link href="/account" onClick={() => setAccountOpen(false)}>
                      My Dashboard
                    </Link>
                    <Link href="/account/orders" onClick={() => setAccountOpen(false)}>
                      My Orders
                    </Link>
                    <Link href="/account/quotes" onClick={() => setAccountOpen(false)}>
                      My Quotes
                    </Link>
                    {user.role === "admin" && (
                      <Link href="/admin" onClick={() => setAccountOpen(false)}>
                        Admin Panel
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        logout();
                        setAccountOpen(false);
                      }}
                      className={styles.logoutBtn}
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link href="/login" onClick={() => setAccountOpen(false)}>
                      Login
                    </Link>
                    <Link href="/register" onClick={() => setAccountOpen(false)}>
                      Register
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>

          <button
            className={styles.mobileToggle}
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Menu"
          >
            {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className={styles.mobileMenu}>
          <Link href="/shop" onClick={() => setMobileOpen(false)}>Shop</Link>
          <Link href="/bulk-order" onClick={() => setMobileOpen(false)}>Bulk Orders</Link>
          <Link href="/cart" onClick={() => setMobileOpen(false)}>Cart ({cartCount})</Link>
          <Link href="/wishlist" onClick={() => setMobileOpen(false)}>Wishlist ({wishlistCount})</Link>
          {user ? (
            <>
              <Link href="/account" onClick={() => setMobileOpen(false)}>My Account</Link>
              {user.role === "admin" && <Link href="/admin" onClick={() => setMobileOpen(false)}>Admin Panel</Link>}
            </>
          ) : (
            <Link href="/login" onClick={() => setMobileOpen(false)}>Login</Link>
          )}
        </div>
      )}
    </header>
  );
}
