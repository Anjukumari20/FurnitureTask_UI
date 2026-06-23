"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import styles from "../login/login.module.css";
import { FiEye, FiEyeOff } from "react-icons/fi";

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    role: "customer",
    companyName: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { ok, data } = await register(form);
    setLoading(false);
    if (ok) {
      router.push("/");
    } else {
      setError(data.message || "Registration failed");
    }
  }

  return (
    <div className={styles.wrap}>
      <div className={`card ${styles.box}`} style={{ maxWidth: 440 }}>
        <h1 className={styles.title}>Create an account</h1>
        <p className="text-muted mb-3">Join FurniBiz to start shopping or sourcing in bulk</p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input className="form-input" name="name" value={form.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input type="email" className="form-input" name="email" value={form.email} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input className="form-input" name="phone" value={form.phone} onChange={handleChange} />
            </div>
              <div className="form-group">
                <label className="form-label">Password</label>

                <div className={styles.passwordWrapper}>
                  <input
                    type={showPassword ? "text" : "password"}
                    className="form-input"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    minLength={6}
                  />

              <button
                type="button"
                className={styles.showBtn}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </button>
          </div>
        </div>
          </div>

          <div className="form-group">
            <label className="form-label">Account Type</label>
            <select className="form-select" name="role" value={form.role} onChange={handleChange}>
              <option value="customer">Individual / Retail Customer</option>
              <option value="corporate">Corporate / Business Customer</option>
            </select>
          </div>

          {form.role === "corporate" && (
            <div className="form-group">
              <label className="form-label">Company Name</label>
              <input className="form-input" name="companyName" value={form.companyName} onChange={handleChange} required />
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-block mt-2" disabled={loading}>
            {loading ? <span className="spinner" /> : "Create Account"}
          </button>
        </form>

        <p className="text-muted mt-3" style={{ textAlign: "center", fontSize: 13.5 }}>
          Already have an account?{" "}
          <Link href="/login" className="text-gold" style={{ fontWeight: 600 }}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
