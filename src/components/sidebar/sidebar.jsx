"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { LayoutDashboard, FileText, User, LogOut } from "lucide-react";

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState({name:" ", email:" "});

  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");
    const storedEmail = localStorage.getItem("UserEmail");
    if (storedUser && storedEmail) {
      setUser({name: storedUser, email: storedEmail});
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("UserEmail");
    router.replace("/");
  };

  const navItems = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Schemes", path: "/schemes", icon: FileText },
    { name: "Profile", path: "/profile", icon: User },
  ];

  return (
    <>
      <div className="md:hidden sticky top-0 z-50 
        bg-linear-to-r from-blue-600/80 to-indigo-600/80 
        backdrop-blur-md border-b border-white/10 shadow-sm">

        <div className="flex items-center justify-between px-4 py-3 text-white">

        <div
          onClick={() => router.push("/dashboard")}
          className="cursor-pointer select-none"
        >

          <div className="flex items-center">

            <div className="relative mr-3 flex-shrink-0">

              <div className="w-9 h-9 rounded-[12px] bg-gradient-to-br from-violet-400/30 to-cyan-300/20 border border-white/10 backdrop-blur-sm rotate-6 shadow-lg"></div>

              <div className="absolute inset-0 flex items-center justify-center -rotate-6">

                <span className="text-violet-100 text-base font-black">
                  स
                </span>

              </div>

            </div>

            <div className="leading-none">

              <h1 className="flex items-end">

                <span className="text-[27px] font-black tracking-[-1.8px] text-white">
                  Scheme
                </span>

                <span className="ml-1 text-[25px] font-bold tracking-[-1px] text-violet-100">
                  सेतु
                </span>

              </h1>

              <p className="text-[8px] uppercase tracking-[3px] text-cyan-100/60 mt-1 pl-[2px]">
                SMART SCHEME DISCOVERY
              </p>

            </div>

          </div>

        </div>

          <button
            onClick={() => setOpen(true)}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/15 active:scale-95 transition backdrop-blur-sm border border-white/10"
          >
            <span className="text-xl leading-none">
              ☰
            </span>
          </button>

        </div>

      </div>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
        />
      )}

      {/* SIDEBAR */}
      <div
        className={`fixed z-50 top-0 left-0 h-screen w-64 bg-white border-r p-5 flex flex-col transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0 md:flex`}
      >

      <div className="mb-6 select-none">

      <div
          onClick={() => router.push("/")}
          className="cursor-pointer select-none"
        >

          <div className="flex items-center">

            <div className="relative mr-3">

              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 rotate-12 shadow-lg"></div>

              <div className="absolute inset-0 flex items-center justify-center -rotate-12">

                <span className="text-white text-lg font-black">
                  स
                </span>

              </div>

            </div>

            <div className="leading-none">

              <h1 className="flex items-end">

                <span className="text-[29px] md:text-[33px] font-black tracking-[-2px] text-[#0f172a]">
                  Scheme
                </span>

                <span className="ml-1 text-[27px] md:text-[31px] font-bold tracking-[-1px] text-[#2563eb]">
                  सेतु
                </span>

              </h1>

              <p className="text-[10px] uppercase tracking-[3px] text-slate-400 mt-1">
                Smart Scheme Discovery
              </p>

            </div>

          </div>

        </div>

      </div>

        <div className="mb-6 bg-slate-50 border rounded-xl p-3">
          <p className="text-sm font-medium text-slate-800">
            {user.name || "User"}
          </p>
          <p className="text-xs text-slate-500">
            {user?.email || "user@email.com"}
          </p>
        </div>

        <p className="text-[10px] text-slate-400 uppercase mb-2">
          Navigation
        </p>

        <div className="space-y-1 text-sm">

          {navItems.map((item) => {
            const isActive = pathname === item.path;
            const Icon = item.icon;

            return (
              <button
                key={item.path}
                onClick={() => {
                  router.push(item.path);
                  setOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition relative
                
                ${
                  isActive
                    ? "bg-blue-50 text-blue-600 font-medium"
                    : "text-slate-600 hover:bg-slate-100"
                }
                `}
              >

                {isActive && (
                  <span className="absolute left-0 top-0 h-full w-1 bg-blue-600 rounded-r"></span>
                )}

                <Icon
                  size={18}
                  className={`transition ${
                    isActive ? "text-blue-600" : "text-slate-500"
                  }`}
                />

                <span>{item.name}</span>

              </button>
            );
          })}

        </div>

        <div className="mt-auto pt-6 border-t">

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-red-600 hover:bg-red-50"
          >
            <span><LogOut/></span>
            Logout
          </button>

        </div>

      </div>
    </>
  );
}