"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Menu, X } from "lucide-react";

export default function Navbar({ showSearch = true }) {
  const router = useRouter();

  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="sticky top-0 z-50 bg-linear-to-r from-[#eef5fb] to-[#e6f0fa] backdrop-blur-md border-b border-[#e2e8f0] shadow-sm">

        <div className="px-4 md:px-12 py-3.5 flex items-center justify-between">

          <div
            onClick={() => router.push("/")}
            className="cursor-pointer select-none"
          >

          <div className="flex items-center">

            <div className="relative mr-3">

              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-400 rotate-12 shadow-lg"></div>

              <div className="absolute inset-0 flex items-center justify-center -rotate-12">

                <span className="text-white text-lg font-black">
                  ✓
                </span>

              </div>

            </div>

            <div className="leading-none">

              <h1 className="text-[30px] md:text-[34px] font-black tracking-[-2px]">

                <span className="text-[#0f172a]">
                  Eligi
                </span>

                <span className="text-emerald-600">
                  fy
                </span>

              </h1>

              <p className="text-[10px] uppercase tracking-[3px] text-slate-400 mt-1">
                Smart Eligibility Platform
              </p>

            </div>

           </div>
           
          </div>

          {showSearch && (
            <div className="hidden md:flex flex-1 justify-center">
              <div className="flex items-center w-full max-w-md bg-white border rounded-lg px-3 py-2 shadow-sm">
                <Search size={16} className="text-slate-500 mr-2" />
                <input
                  placeholder="Search schemes"
                  onFocus={() => router.push("/search")}
                  className="bg-transparent w-full text-sm outline-none"
                />
              </div>
            </div>
          )}

          <div className="flex items-center gap-3">

            {showSearch && (
              <button
                onClick={() => setSearchOpen(true)}
                className="md:hidden p-2 rounded-md hover:bg-black/5"
              >
                <Search size={18} />
              </button>
            )}

            <button
              onClick={() => router.push("/login")}
              className="hidden md:block text-sm text-slate-600 hover:text-black"
            >
              Login
            </button>

            <button
              onClick={() => setMenuOpen(true)}
              className="md:hidden p-2 rounded-md hover:bg-black/5"
            >
              <Menu size={20} />
            </button>

            <button
              onClick={() => router.push("/register")}
              className="hidden md:block bg-[#1e4f7a] text-white px-4 py-2 rounded-md text-sm"
            >
              Get Started
            </button>

          </div>

        </div>
      </div>

      {showSearch && searchOpen && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-start justify-center pt-20 px-4">

          <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-4">

            <div className="flex items-center gap-2">

              <Search size={16} className="text-slate-400" />

              <input
                autoFocus
                placeholder="Search schemes..."
                onChange={() => router.push("/search")}
                className="w-full outline-none text-sm"
              />

              <button onClick={() => setSearchOpen(false)}>
                <X size={18} />
              </button>

            </div>

          </div>

        </div>
      )}

    {menuOpen && (
      
      <div className="fixed inset-0 z-50">

        <div
          className="absolute inset-0 bg-black/20 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />

        <div className="absolute top-4 right-4 w-[88%] max-w-xs overflow-hidden rounded-3xl border border-white/40 bg-white/80 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.18)] animate-in slide-in-from-top-3 fade-in duration-300">

          <div className="relative p-5 border-b border-slate-200/70">

            <div className="absolute top-0 right-0 w-28 h-28 bg-blue-100 rounded-full blur-3xl opacity-60"></div>

            <div className="relative flex items-center justify-between">

              <div>
                <p className="text-lg font-semibold text-[#183b5b]">
                  Eligify
                </p>

                <p className="text-xs text-slate-500 mt-1">
                  Explore schemes smarter
                </p>
              </div>

              <button
                onClick={() => setMenuOpen(false)}
                className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition"
              >
                <X size={16} className="text-slate-600" />
              </button>

            </div>

          </div>

          <div className="p-4 space-y-2">

            <button
              onClick={() => {
                router.push("/");
                setMenuOpen(false);
              }}
              className="w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200/70 transition group"
            >

              <div className="flex flex-col items-start">
                <span className="text-sm font-medium text-[#183b5b]">
                  Home
                </span>

                <span className="text-[11px] text-slate-500">
                  Return to homepage
                </span>
              </div>

              <span className="text-slate-400 group-hover:translate-x-1 transition">
                →
              </span>

            </button>

            <button
              onClick={() => {
                router.push("/search");
                setMenuOpen(false);
              }}
              className="w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200/70 transition group"
            >

              <div className="flex flex-col items-start">
                <span className="text-sm font-medium text-[#183b5b]">
                  Schemes
                </span>

                <span className="text-[11px] text-slate-500">
                  Browse available schemes
                </span>
              </div>

              <span className="text-slate-400 group-hover:translate-x-1 transition">
                →
              </span>

            </button>

            <button
              onClick={() => {
                router.push("/login");
                setMenuOpen(false);
              }}
              className="w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200/70 transition group"
            >

              <div className="flex flex-col items-start">
                <span className="text-sm font-medium text-[#183b5b]">
                  Login
                </span>

                <span className="text-[11px] text-slate-500">
                  Access your account
                </span>
              </div>

              <span className="text-slate-400 group-hover:translate-x-1 transition">
                →
              </span>

            </button>

          </div>

          <div className="p-4 pt-0">

            <button
              onClick={() => {
                router.push("/register");
                setMenuOpen(false);
              }}
              className="w-full rounded-2xl bg-linear-to-r from-[#1e4f7a] to-[#2e6da4] text-white py-3 text-sm font-medium shadow-lg hover:scale-[1.01] transition"
            >
              Get Started
            </button>

          </div>

        </div>

      </div>
    )}
    </>
  );
}