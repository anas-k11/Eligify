"use client";

import { useRouter } from "next/navigation";

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-slate-100">

      {/* 🔥 NAVBAR */}
      <div className="sticky top-0 z-50 bg-white border-b px-6 py-3 flex justify-between items-center">
        <h1 className="text-lg font-semibold text-blue-700">
          SchemeSetu
        </h1>

        <div className="space-x-3">
          <button
            onClick={() => router.push("/login")}
            className="text-sm text-blue-600 hover:underline"
          >
            Login
          </button>

          <button
            onClick={() => router.push("/register")}
            className="text-sm bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700"
          >
            Register
          </button>
        </div>
      </div>

      {/* 🔥 HERO */}
      <div className="relative overflow-hidden bg-linear-to-br from-blue-600 to-indigo-600 text-white px-6 py-20">

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

          {/* LEFT */}
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold mb-4 leading-tight">
              Discover Government Schemes Made For You
            </h2>

            <p className="text-sm text-blue-100 mb-6">
              Find schemes you are eligible for based on your profile. No need to search multiple websites.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => router.push("/register")}
                className="bg-white text-blue-600 px-5 py-2 rounded-md text-sm font-medium hover:bg-slate-100"
              >
                Get Started
              </button>

              <button
                onClick={() => router.push("/schemes")}
                className="border border-white px-5 py-2 rounded-md text-sm hover:bg-white/10"
              >
                Browse Schemes
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative flex justify-center">

            <img
              src="/gov.png"
              alt="Government Schemes"
              className="w-full max-w-lg rounded-xl shadow-2xl"
            />

            <div className="absolute top-4 left-4 bg-white text-slate-700 text-xs px-3 py-1 rounded-md shadow animate-pulse">
              ✔ Verified Schemes
            </div>

            <div className="absolute bottom-4 right-4 bg-white text-green-700 text-xs px-3 py-1 rounded-md shadow">
              ₹ Benefits Available
            </div>

          </div>

        </div>
      </div>

      {/* 🔥 TRUST BAR */}
      <div className="bg-blue-50 text-center text-xs text-blue-800 py-2 border-b">
        Designed to simplify access to government welfare schemes
      </div>

      {/* 🔥 STATS */}
      <div className="px-6 py-10">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-center">

          <div>
            <h3 className="text-xl font-semibold text-blue-600">50+</h3>
            <p className="text-xs text-slate-500">Schemes</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-blue-600">10k+</h3>
            <p className="text-xs text-slate-500">Users</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-blue-600">100%</h3>
            <p className="text-xs text-slate-500">Free</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-blue-600">24/7</h3>
            <p className="text-xs text-slate-500">Access</p>
          </div>

        </div>
      </div>

      {/* 🔥 HOW IT WORKS */}
      <div className="px-6 py-12">
        <div className="max-w-5xl mx-auto text-center mb-8">
          <h3 className="text-lg font-semibold text-slate-800">
            How It Works
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">

          {["Create Profile", "Check Eligibility", "Apply Easily"].map((step, i) => (
            <div key={i} className="bg-white border rounded-xl p-5 text-center">
              <div className="text-blue-600 font-semibold mb-2">
                Step {i + 1}
              </div>
              <h4 className="text-sm font-semibold">{step}</h4>
              <p className="text-xs text-slate-500">
                Simple and user-friendly process
              </p>
            </div>
          ))}

        </div>
      </div>

      {/* 🔥 CATEGORIES */}
      <div className="bg-white border-t px-6 py-12">
        <div className="max-w-5xl mx-auto text-center mb-6">
          <h3 className="text-lg font-semibold text-slate-800">
            Explore Categories
          </h3>
        </div>

        <div className="grid md:grid-cols-4 gap-4 max-w-5xl mx-auto text-center">
          {["Agriculture", "Education", "Women", "Employment"].map((cat) => (
            <div key={cat} className="border rounded-xl p-4 hover:bg-slate-50">
              <p className="text-sm font-medium text-slate-700">{cat}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 🔥 TOP SCHEMES */}
      <div className="px-6 py-12">
        <div className="max-w-6xl mx-auto">

          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-slate-800">
              Popular Schemes
            </h3>

            <button
              onClick={() => router.push("/schemes")}
              className="text-sm text-blue-600 hover:underline"
            >
              View All
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-4">

            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white border rounded-xl p-4 shadow-sm hover:shadow-md transition">

                <h4 className="text-sm font-semibold text-slate-800 mb-2">
                  PM Kisan Samman Nidhi
                </h4>

                <p className="text-xs text-slate-600 mb-3">
                  ₹6000 per year income support for farmers
                </p>

                <span className="text-[10px] px-2 py-1 bg-green-100 text-green-700 rounded">
                  Agriculture
                </span>

              </div>
            ))}

          </div>

        </div>
      </div>

      {/* 🔥 TRUST */}
      <div className="px-6 py-10 bg-white border-t text-center">

        <h3 className="text-lg font-semibold text-slate-800 mb-3">
          Trusted & Transparent Platform
        </h3>

        <p className="text-sm text-slate-600 mb-6">
          Only official scheme information. No intermediaries. No hidden charges.
        </p>

        <div className="grid md:grid-cols-3 gap-4 max-w-5xl mx-auto text-sm">

          <div className="bg-slate-50 border rounded-lg p-4">
            ✔ Official Links Only
          </div>

          <div className="bg-slate-50 border rounded-lg p-4">
            ✔ Free Access
          </div>

          <div className="bg-slate-50 border rounded-lg p-4">
            ✔ Secure Platform
          </div>

        </div>

      </div>

      {/* 🔥 CTA */}
      <div className="bg-blue-600 text-white text-center px-6 py-12">

        <h3 className="text-lg font-semibold mb-3">
          Start Exploring Schemes Today
        </h3>

        <button
          onClick={() => router.push("/register")}
          className="bg-white text-blue-600 px-6 py-2 rounded-md text-sm hover:bg-slate-100"
        >
          Create Account
        </button>

      </div>

      {/* 🔥 FOOTER */}
      <div className="bg-slate-100 border-t text-center text-xs text-slate-500 py-4">
        © 2026 SchemeSetu. Built for public benefit.
      </div>

    </div>
  );
}