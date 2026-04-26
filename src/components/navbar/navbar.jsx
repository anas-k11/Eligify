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
            className="cursor-pointer"
          >
            <h1 className="text-2xl font-bold">
              <span className="text-[#163b63]">Yojana</span>
              <span className="text-yellow-300">Setu</span>
            </h1>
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
            className="absolute inset-0"
            onClick={() => setMenuOpen(false)}
          />

          <div className="absolute top-16 right-4 w-56 bg-white rounded-xl shadow-lg border p-4">

            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-medium text-[#163b63]">
                Menu
              </span>
              <button onClick={() => setMenuOpen(false)}>
                <X size={16} />
              </button>
            </div>

            <div className="flex flex-col gap-3 text-sm">

              <button onClick={() => router.push("/")}>Home</button>

              <button onClick={() => router.push("/search")}>
                Schemes
              </button>

              <button onClick={() => router.push("/login")}>
                Login
              </button>

              <button
                onClick={() => router.push("/register")}
                className="bg-[#1e4f7a] text-white px-3 py-2 rounded-md mt-2"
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