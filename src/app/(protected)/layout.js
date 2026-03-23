"use client";

import Sidebar from "@/components/sidebar/sidebar";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ProtectedLayout({ children }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/login");
    } else {
      setLoading(false);
    }
  }, [router]);

  // 🔥 prevent flash
  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-sm text-slate-500">
        Loading...
      </div>
    );
  }

  return (
    <div className="bg-slate-100 min-h-screen">

      <Sidebar />

      {/* MAIN CONTENT */}
      <main className="md:ml-64 p-4 pt-6">
        {children}
      </main>

    </div>
  );
}