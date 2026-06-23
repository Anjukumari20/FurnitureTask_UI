"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import styles from "./login.module.css";
import { FiEye, FiEyeOff } from "react-icons/fi";

function LoginForm() {
  const { login } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { ok, data } = await login(form.email, form.password);
    setLoading(false);
    if (ok) {
      router.push(redirect);
    } else {
      setError(data.message || "Login failed");
    }
  }

  return (
    <div className={styles.wrap}>
      <div className={`card ${styles.box}`}>
        <h1 className={styles.title}>Welcome back</h1>
        <p className="text-muted mb-3">Login to your FurniBiz account</p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-input"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          <div className={styles.passwordWrapper}>
            <input
              type={showPassword ? "text" : "password"}
              className="form-input"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />

          <button
            type="button"
            className={styles.showBtn}
            onClick={() => setShowPassword(!showPassword)}
          >
          {showPassword ? <FiEyeOff /> : <FiEye />}
        </button>
      </div>
        </form>

        <p className="text-muted mt-3" style={{ textAlign: "center", fontSize: 13.5 }}>
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-gold" style={{ fontWeight: 600 }}>
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
