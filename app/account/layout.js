"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import AccountSidebar from "@/components/account/AccountSidebar";
import Loader from "@/components/Loader";

export default function AccountLayout({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login?redirect=/account");
    }
  }, [loading, user, router]);

  if (loading) return <Loader />;
  if (!user) return null;

  return (
    <div className="container" style={{ paddingTop: 24, paddingBottom: 50 }}>
      <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 24 }}>
        <AccountSidebar />
        <div style={{ minWidth: 0 }}>{children}</div>
      </div>
    </div>
  );
}
