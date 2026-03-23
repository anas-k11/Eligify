"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.replace("/login");
    }
  }, []);

  return (
    <div className="min-h-screen flex bg-slate-100">

      {/* 🔥 MAIN CONTENT */}
      <div className="flex-1 p-6">

        {/* HEADER */}
        <div className="mb-6">
          <h1 className="text-xl font-semibold text-slate-800">
            Dashboard
          </h1>
          <p className="text-sm text-slate-500">
            Overview of your schemes and profile
          </p>
        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">

          {/* Eligible Schemes */}
          <div className="bg-white border rounded-xl p-4 shadow-sm">
            <p className="text-xs text-slate-500">Eligible Schemes</p>
            <h2 className="text-2xl font-semibold text-blue-600 mt-1">
              12
            </h2>
          </div>

          {/* Total Schemes */}
          <div className="bg-white border rounded-xl p-4 shadow-sm">
            <p className="text-xs text-slate-500">Total Schemes</p>
            <h2 className="text-2xl font-semibold text-slate-800 mt-1">
              48
            </h2>
          </div>

          {/* Profile Status */}
          <div className="bg-white border rounded-xl p-4 shadow-sm">
            <p className="text-xs text-slate-500">Profile Status</p>
            <h2 className="text-2xl font-semibold text-yellow-600 mt-1">
              Incomplete
            </h2>
          </div>

        </div>

        {/* QUICK ACTIONS */}
        <div className="bg-white border rounded-xl p-5 shadow-sm">

          <h3 className="text-sm font-semibold text-slate-700 mb-4">
            Quick Actions
          </h3>

          <div className="flex flex-wrap gap-3">

            <button
              onClick={() => router.push("/schemes")}
              className="px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700"
            >
              View Schemes
            </button>

            <button
              onClick={() => router.push("/profile")}
              className="px-4 py-2 border text-sm rounded-md hover:bg-slate-100"
            >
              Complete Profile
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}