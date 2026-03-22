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

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("loggedInUser");
    router.push("/login");
  };

  return (
    <div className="min-h-screen flex bg-slate-100">

      {/* 🔥 SIDEBAR */}
      <div className="w-64 bg-white border-r hidden md:flex flex-col p-5">

        <h2 className="text-lg font-semibold text-blue-600 mb-6">
          SchemeSetu
        </h2>

        <div className="space-y-2 text-sm">

          <button className="w-full text-left px-3 py-2 rounded-md bg-blue-50 text-blue-600">
            Dashboard
          </button>

          <button
            onClick={() => router.push("/schemes")}
            className="w-full text-left px-3 py-2 rounded-md hover:bg-slate-100"
          >
            Schemes
          </button>

          <button
            onClick={() => router.push("/profile")}
            className="w-full text-left px-3 py-2 rounded-md hover:bg-slate-100"
          >
            Profile
          </button>

        </div>

        <div className="mt-auto">
          <button
            onClick={handleLogout}
            className="w-full text-left px-3 py-2 rounded-md text-red-600 hover:bg-red-50"
          >
            Logout
          </button>
        </div>

      </div>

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