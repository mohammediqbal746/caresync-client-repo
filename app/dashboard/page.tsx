"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login");
      return;
    }

    const role = (user.role || "patient").toLowerCase();
    if (role === "admin") {
      router.replace("/dashboard/admin");
    } else if (role === "operator" || role === "doctor") {
      router.replace("/dashboard/operator");
    } else {
      router.replace("/dashboard/patient");
    }
  }, [user, loading, router]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="h-40 animate-pulse rounded-2xl border border-slate-200 bg-slate-100" />
    </div>
  );
}
