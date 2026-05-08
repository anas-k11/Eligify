"use client";

import Sidebar from "@/components/sidebar/sidebar";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ProtectedLayout({ children }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [matchingLoading, setMatchingLoading] = useState(false);

  useEffect(() => {

    const checkLoading = () => {
      const status =
        localStorage.getItem("matchingLoading") === "true";

      setMatchingLoading(status);
    };

    checkLoading();

    const interval = setInterval(checkLoading, 300);

    return () => clearInterval(interval);

  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/login");
    } else {
      setLoading(false);
    }
  }, [router]);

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

      <main className="md:ml-64 p-4 pt-6">
        {children}
      </main>

      {matchingLoading && (
        <div className="fixed bottom-5 right-5 z-100 animate-in slide-in-from-bottom-4 fade-in duration-300">

          <div className="flex items-center gap-4 bg-white border border-slate-200 shadow-xl rounded-2xl px-4 py-3 min-w-75">

            <div className="relative w-5 h-5">

              <div className="absolute inset-0 rounded-full border-2 border-blue-100"></div>

              <div className="absolute inset-0 rounded-full border-2 border-blue-600 border-t-transparent animate-spin"></div>

            </div>

            <div className="flex-1">

              <p className="text-sm font-medium text-[#183b5b]">
                Calculating Match Scores
              </p>

              <p className="text-xs text-slate-500 mt-0.5">
                Finding the best schemes for your profile...
              </p>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}