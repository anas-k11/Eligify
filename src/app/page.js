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
      description: "Financial assistance for housing",
      category: "Housing",
    },
    {
      id: 3,
      name: "Beti Bachao Beti Padhao",
      description: "Support for girl child education",
      category: "Women",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      {/* NAVBAR */}
      <div className="sticky top-0 z-50 bg-white border-b border-slate-200">
        <div className="w-full px-6 md:px-10 lg:px-16 py-3 flex justify-between items-center">

          <h1 className="text-lg font-semibold text-indigo-700">
            Punjab Scheme Sahayak
          </h1>

          <div className="flex gap-4">
            <button
              onClick={() => router.push("/login")}
              className="text-sm text-slate-600 hover:text-indigo-600"
            >
              Login
            </button>

            <button
              onClick={() => router.push("/register")}
              className="bg-indigo-600 text-white px-4 py-1.5 rounded-md text-sm hover:bg-indigo-700"
            >
              Register
            </button>
          </div>

        </div>
      </div>

      {/* HERO */}
      <div className="max-w-6xl mx-auto px-6 py-20">

        <div className="border-l-4 border-indigo-600 pl-6">

          <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Access Government Schemes <br /> Without Confusion
          </h2>

          <p className="text-slate-600 mb-6 max-w-lg">
            Discover, check eligibility, and apply for Punjab government schemes — all from one simple platform.
          </p>

          <button
            onClick={() => router.push("/schemes")}
            className="bg-indigo-600 text-white px-6 py-2 rounded-md text-sm hover:bg-indigo-700 shadow-sm"
          >
            Explore Schemes
          </button>

        </div>

      </div>

      {/* TRUST STRIP */}
      <div className="bg-indigo-50 text-indigo-800 text-center text-sm py-2 border-y border-slate-200">
        Official scheme information • No middlemen • 100% Free
      </div>

      {/* STATS */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">

        {["50+", "10k+", "100%", "24/7"].map((stat, i) => (
          <div key={i}>
            <h3 className="text-2xl font-bold text-indigo-600">{stat}</h3>
            <p className="text-sm text-slate-500">
              {["Schemes", "Users", "Free", "Support"][i]}
            </p>
          </div>
        ))}

      </div>

      {/* HOW IT WORKS */}
      <div className="bg-white border-t border-slate-200 py-16">
        <div className="max-w-6xl mx-auto px-6">

          <h3 className="text-xl font-semibold mb-10">
            How It Works
          </h3>

          <div className="grid md:grid-cols-3 gap-6">

            {["Create Profile", "Check Eligibility", "Apply Easily"].map((title, i) => (
              <div key={i} className="border-l-2 border-indigo-500 pl-4">

                <h4 className="font-semibold mb-1">{title}</h4>
                <p className="text-sm text-slate-500">
                  {[
                    "Enter your personal details",
                    "Find schemes you qualify for",
                    "Apply through official portals"
                  ][i]}
                </p>

              </div>
            ))}

          </div>

        </div>
      </div>

      {/* CATEGORIES (FIXED) */}
      <div className="max-w-6xl mx-auto px-6 py-16">

        <h3 className="text-xl font-semibold mb-10">
          Scheme Categories
        </h3>

        <div className="grid md:grid-cols-4 gap-6">

          {[
            { name: "Agriculture", icon: "🌾", desc: "Farmer support & subsidies" },
            { name: "Education", icon: "🎓", desc: "Scholarships & learning aid" },
            { name: "Women Welfare", icon: "👩", desc: "Support for women & families" },
            { name: "Employment", icon: "💼", desc: "Jobs & skill development" },
          ].map((cat, i) => (
            <div
              key={i}
              className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition group cursor-pointer"
            >
              <div className="text-2xl mb-3">{cat.icon}</div>

              <p className="font-semibold text-slate-800 group-hover:text-indigo-600 transition">
                {cat.name}
              </p>

              <p className="text-xs text-slate-500 mt-1">
                {cat.desc}
              </p>

              <div className="mt-4 h-0.5 w-0 bg-indigo-500 group-hover:w-full transition-all duration-300"></div>
            </div>
          ))}

        </div>

      </div>

      {/* POPULAR SCHEMES */}
      <div className="max-w-6xl mx-auto px-6 py-16">

        <div className="flex justify-between mb-6">
          <h3 className="text-xl font-semibold">Popular Schemes</h3>
          <button
            onClick={() => router.push("/schemes")}
            className="text-indigo-600 text-sm"
          >
            View All
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">

          {demoSchemes.map((scheme) => (
            <div key={scheme.id} className="bg-white p-5 border rounded-xl hover:shadow-md transition">

              <h4 className="font-semibold mb-2">{scheme.name}</h4>

              <p className="text-sm text-slate-600 mb-3">
                {scheme.description}
              </p>

              <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded">
                {scheme.category}
              </span>

            </div>
          ))}

        </div>

      </div>

      {/* CTA */}
      <div className="bg-indigo-600 text-white text-center py-16 px-6">

        <h3 className="text-2xl font-semibold mb-3">
          Start Exploring Schemes Today
        </h3>

        <button
          onClick={() => router.push("/register")}
          className="bg-white text-indigo-600 px-6 py-2 rounded-md text-sm hover:bg-slate-100"
        >
          Create Account
        </button>

      </div>

      {/* FOOTER */}
      <div className="text-center text-xs text-slate-500 py-6">
        © 2026 Punjab Scheme Sahayak
      </div>

    </div>
  );
}