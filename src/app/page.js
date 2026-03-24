"use client";

import { useRouter } from "next/navigation";

export default function LandingPage() {
  const router = useRouter();

  const demoSchemes = [
  {
    id: 1,
    name: "PM Kisan Samman Nidhi",
    description: "₹6000 per year income support for farmers",
    category: "Agriculture",
  },
  {
    id: 2,
    name: "PM Awas Yojana",
    description: "Financial assistance for affordable housing",
    category: "Housing",
  },
  {
    id: 3,
    name: "Beti Bachao Beti Padhao",
    description: "Support for girl child education and welfare",
    category: "Women",
  },
];

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-slate-100">

    {/* NAVBAR */}
    <div className="sticky top-0 z-50 
      bg-white/80 backdrop-blur-md 
      border-b border-slate-200 shadow-sm">

      <div className="px-6 py-3 flex justify-between items-center">

        <h1 className="text-lg font-semibold tracking-tight text-blue-700">
          SchemeSetu
        </h1>

        {/* ACTIONS */}
        <div className="flex items-center gap-3">

          <button
            onClick={() => router.push("/login")}
            className="text-sm text-blue-600 hover:text-blue-700 transition"
          >
            Login
          </button>

          <button
            onClick={() => router.push("/register")}
            className="text-sm bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 transition shadow-sm"
          >
            Register
          </button>

        </div>

      </div>

    </div>
      {/* HERO */}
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

      {/* TRUST BAR */}
      <div className="bg-blue-50 text-center text-xs text-blue-800 py-2 border-b">
        Designed to simplify access to government welfare schemes
      </div>

     {/* PLATFORM VALUE + STATS */}
      <div className="px-6 py-12">
        <div className="max-w-5xl mx-auto">

          {/* HEADING */}
          <div className="text-center mb-8">
            <h3 className="text-lg font-semibold text-slate-800">
              Simplifying Access to Government Schemes
            </h3>
            <p className="text-sm text-slate-500 mt-2">
              One platform to discover, check eligibility, and apply
            </p>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">

            <div className="bg-white border rounded-xl p-4">
              <h3 className="text-xl font-semibold text-blue-600">50+</h3>
              <p className="text-xs text-slate-500">Schemes Listed</p>
            </div>

            <div className="bg-white border rounded-xl p-4">
              <h3 className="text-xl font-semibold text-blue-600">10k+</h3>
              <p className="text-xs text-slate-500">Citizens Helped</p>
            </div>

            <div className="bg-white border rounded-xl p-4">
              <h3 className="text-xl font-semibold text-blue-600">100%</h3>
              <p className="text-xs text-slate-500">Free Platform</p>
            </div>

            <div className="bg-white border rounded-xl p-4">
              <h3 className="text-xl font-semibold text-blue-600">24/7</h3>
              <p className="text-xs text-slate-500">Availability</p>
            </div>

          </div>

        </div>
      </div>


      {/* HOW IT WORKS */}
      <div className="px-6 py-12 bg-white border-t">
        <div className="max-w-5xl mx-auto">

          <div className="text-center mb-10">
            <h3 className="text-lg font-semibold text-slate-800">
              How It Works
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">

            <div className="border rounded-xl p-5 text-center hover:shadow-sm transition">
              <div className="text-blue-600 font-semibold mb-2 text-sm">
                Step 1
              </div>
              <h4 className="text-sm font-semibold mb-1">
                Create Your Profile
              </h4>
              <p className="text-xs text-slate-500">
                Add your personal and socio-economic details
              </p>
            </div>

            <div className="border rounded-xl p-5 text-center hover:shadow-sm transition">
              <div className="text-blue-600 font-semibold mb-2 text-sm">
                Step 2
              </div>
              <h4 className="text-sm font-semibold mb-1">
                Get Matched
              </h4>
              <p className="text-xs text-slate-500">
                Instantly find schemes you are eligible for
              </p>
            </div>

            <div className="border rounded-xl p-5 text-center hover:shadow-sm transition">
              <div className="text-blue-600 font-semibold mb-2 text-sm">
                Step 3
              </div>
              <h4 className="text-sm font-semibold mb-1">
                Apply Easily
              </h4>
              <p className="text-xs text-slate-500">
                Access official links and apply directly
              </p>
            </div>

          </div>

        </div>
      </div>


      {/* CATEGORIES */}
      <div className="px-6 py-12">
        <div className="max-w-5xl mx-auto">

          <div className="text-center mb-8">
            <h3 className="text-lg font-semibold text-slate-800">
              Schemes Across Key Sectors
            </h3>
            <p className="text-sm text-slate-500 mt-2">
              Explore schemes based on your needs and category
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-4">

            <div className="bg-white border rounded-xl p-4 text-center hover:shadow-sm transition">
              🌾
              <p className="text-sm font-medium mt-2">Agriculture</p>
              <p className="text-xs text-slate-500">Farmer support & subsidies</p>
            </div>

            <div className="bg-white border rounded-xl p-4 text-center hover:shadow-sm transition">
              🎓
              <p className="text-sm font-medium mt-2">Education</p>
              <p className="text-xs text-slate-500">Scholarships & learning aid</p>
            </div>

            <div className="bg-white border rounded-xl p-4 text-center hover:shadow-sm transition">
              👩
              <p className="text-sm font-medium mt-2">Women Welfare</p>
              <p className="text-xs text-slate-500">Support for women & families</p>
            </div>

            <div className="bg-white border rounded-xl p-4 text-center hover:shadow-sm transition">
              💼
              <p className="text-sm font-medium mt-2">Employment</p>
              <p className="text-xs text-slate-500">Jobs & skill development</p>
            </div>

          </div>

        </div>
      </div>
      {/* TOP SCHEMES */}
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

          {demoSchemes.map((scheme) => (
            <div
              key={scheme.id}
              className="bg-white border rounded-xl p-4 shadow-sm hover:shadow-md transition"
            >

              <h4 className="text-sm font-semibold text-slate-800 mb-2">
                {scheme.name}
              </h4>

              <p className="text-xs text-slate-600 mb-3">
                {scheme.description}
              </p>

              <span className="text-[10px] px-2 py-1 bg-green-100 text-green-700 rounded">
                {scheme.category}
              </span>

            </div>
          ))}

        </div>

        </div>
      </div>

      {/* TRUST */}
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

     {/* CTA */}
    <div className="relative bg-linear-to-br from-blue-600 to-indigo-600 text-white px-6 py-16 overflow-hidden">

      {/* subtle background glow */}
      <div className="absolute inset-0 opacity-10 bg-[radial-linear(circle,white,transparent)]"></div>

      <div className="relative max-w-4xl mx-auto text-center">

        <h3 className="text-xl md:text-2xl font-semibold mb-3">
          Discover Government Benefits You May Be Missing
        </h3>

        <p className="text-sm text-blue-100 mb-6">
          Create your profile and instantly find schemes you are eligible for — simple, fast, and free.
        </p>

        {/* ACTION BUTTONS */}
        <div className="flex justify-center gap-3 flex-wrap">

          <button
            onClick={() => router.push("/register")}
            className="bg-white text-blue-600 px-6 py-2.5 rounded-md text-sm font-medium hover:bg-slate-100 shadow-sm"
          >
            Create Account
          </button>

          <button
            onClick={() => router.push("/schemes")}
            className="border border-white px-6 py-2.5 rounded-md text-sm hover:bg-white/10"
          >
            Browse Schemes
          </button>

        </div>

        {/* trust line */}
        <p className="text-[11px] text-blue-200 mt-4">
          No charges • No intermediaries • Official scheme links only
        </p>

      </div>
    </div>

      {/* FOOTER */}
      <div className="bg-slate-100 border-t text-center text-xs text-slate-500 py-4">
        © 2026 SchemeSetu. Built for public benefit.
      </div>

    </div>
  );
}