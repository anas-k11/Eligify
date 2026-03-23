"use client";

import { useRouter, usePathname } from "next/navigation";

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();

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
    <div className="w-64 bg-white border-r hidden md:flex flex-col p-5">

      {/* LOGO */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-blue-600 tracking-tight">
          SchemeSetu
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Government Services
        </p>
      </div>

      {/* NAVIGATION */}
      <div className="space-y-1 text-sm">

        {navItems.map((item) => {
          const isActive = pathname === item.path;

          return (
            <button
              key={item.path}
              onClick={() => router.push(item.path)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all
              
              ${isActive
                ? "bg-blue-50 text-blue-600 font-medium"
                : "text-slate-600 hover:bg-slate-100"
              }
              
              `}
            >
              <span className="text-base">{item.icon}</span>
              {item.name}
            </button>
          );
        })}

      </div>

      {/* FOOTER */}
      <div className="mt-auto pt-6 border-t">

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-red-600 hover:bg-red-50 transition"
        >
          <span>🚪</span>
          Logout
        </button>

      </div>

    </div>
  );
}