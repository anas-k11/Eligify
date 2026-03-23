"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.replace("/login");
  };

  const navItems = [
    { name: "Dashboard", path: "/dashboard", icon: "🏠" },
    { name: "Schemes", path: "/schemes", icon: "📄" },
    { name: "Profile", path: "/profile", icon: "👤" },
  ];

  return (
    <>
      {/* 🔥 MOBILE TOP BAR */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 bg-white border-b">
        <h2 className="text-sm font-semibold text-blue-600">
          SchemeSetu
        </h2>

        <button onClick={() => setOpen(true)} className="text-xl">
          ☰
        </button>
      </div>

      {/* 🔥 OVERLAY */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
        />
      )}

      {/* 🔥 SIDEBAR */}
      <div
        className={`fixed z-50 top-0 left-0 h-screen w-64 bg-white border-r p-5 flex flex-col transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0 md:flex`}
      >

        {/* LOGO */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-blue-600">
            SchemeSetu
          </h2>
          <p className="text-xs text-slate-400">
            Government Services
          </p>
        </div>

        {/* NAV */}
        <div className="space-y-1 text-sm">
          {navItems.map((item) => {
            const isActive = pathname === item.path;

            return (
              <button
                key={item.path}
                onClick={() => {
                  router.push(item.path);
                  setOpen(false); // close on mobile
                }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition
                ${
                  isActive
                    ? "bg-blue-50 text-blue-600 font-medium"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <span>{item.icon}</span>
                {item.name}
              </button>
            );
          })}
        </div>

        {/* FOOTER */}
        <div className="mt-auto pt-6 border-t">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-red-600 hover:bg-red-50"
          >
            <span>🚪</span>
            Logout
          </button>
        </div>

      </div>
    </>
  );
}