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
    <div className="min-h-screen bg-slate-50">

      {/* NAVBAR */}
      <div className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="px-6 py-3 flex justify-between items-center">

          <h1 className="text-lg font-semibold text-teal-800">
            Punjab Scheme Sahayak
          </h1>

          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push("/login")}
              className="text-sm text-teal-700 hover:text-teal-800"
            >
              Login
            </button>

            <button
              onClick={() => router.push("/register")}
              className="text-sm bg-teal-700 text-white px-3 py-1.5 rounded-md hover:bg-teal-800"
            >
              Register
            </button>
          </div>

        </div>
      </div>

      {/* HERO */}
      <div className="relative w-full h-[480px] flex items-center overflow-hidden">

        <img
          src="/gov1.png"
          alt="Government"
          className="absolute inset-0 w-full h-full object-cover object-[75%_center]"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/110 via-slate-900 via-slate-900/40 to-transparent"></div>

        <div className="relative w-full px-6 md:px-12 lg:px-20 text-white">

          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Find the Right Government Scheme for You
            </h2>

            <p className="text-slate-200 mb-6 text-sm md:text-base">
              Punjab Scheme Sahayak helps you discover and apply for government welfare schemes easily and efficiently.
            </p>

            <button
              onClick={() => router.push("/schemes")}
              className="bg-teal-600 text-white px-6 py-2 rounded-md text-sm hover:bg-teal-700 shadow-md"
            >
              Explore Schemes
            </button>
          </div>

        </div>
      </div>

      {/* TRUST BAR */}
      <div className="bg-emerald-100 text-center text-xs text-emerald-800 py-2 border-b border-slate-200">
        Designed to simplify access to government welfare schemes
      </div>

      {/* STATS */}
      <div className="px-6 py-12">
        <div className="max-w-5xl mx-auto">

          <div className="text-center mb-8">
            <h3 className="text-lg font-semibold text-slate-900">
              Simplifying Access to Government Schemes
            </h3>
            <p className="text-sm text-slate-500 mt-2">
              One platform to discover, check eligibility, and apply
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">

            {["50+", "10k+", "100%", "24/7"].map((stat, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-xl p-4 hover:shadow-md transition">
                <h3 className="text-xl font-semibold text-teal-700">{stat}</h3>
                <p className="text-xs text-slate-500">
                  {["Schemes Listed", "Citizens Helped", "Free Platform", "Availability"][i]}
                </p>
              </div>
            ))}

          </div>

        </div>
      </div>

      {/* HOW IT WORKS */}
      <div className="px-6 py-12 bg-white border-t border-slate-200">
        <div className="max-w-5xl mx-auto">

          <div className="text-center mb-10">
            <h3 className="text-lg font-semibold text-slate-900">
              How It Works
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">

            {["Create Your Profile", "Get Matched", "Apply Easily"].map((title, i) => (
              <div key={i} className="border border-slate-200 rounded-xl p-5 text-center hover:shadow-md transition">
                <div className="text-teal-700 font-semibold mb-2 text-sm">
                  Step {i + 1}
                </div>
                <h4 className="text-sm font-semibold mb-1">{title}</h4>
                <p className="text-xs text-slate-500">
                  {[
                    "Add your personal and socio-economic details",
                    "Instantly find schemes you are eligible for",
                    "Access official links and apply directly"
                  ][i]}
                </p>
              </div>
            ))}

          </div>

        </div>
      </div>

      {/* CATEGORIES */}
      <div className="px-6 py-12">
        <div className="max-w-5xl mx-auto">

          <div className="text-center mb-8">
            <h3 className="text-lg font-semibold text-slate-900">
              Schemes Across Key Sectors
            </h3>
            <p className="text-sm text-slate-500 mt-2">
              Explore schemes based on your needs and category
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-4">

            {["Agriculture", "Education", "Women Welfare", "Employment"].map((cat, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-xl p-4 text-center hover:shadow-md transition">
                <p className="text-sm font-medium mt-2">{cat}</p>
                <p className="text-xs text-slate-500">
                  {[
                    "Farmer support & subsidies",
                    "Scholarships & learning aid",
                    "Support for women & families",
                    "Jobs & skill development"
                  ][i]}
                </p>
              </div>
            ))}

          </div>

        </div>
      </div>

      {/* TOP SCHEMES */}
      <div className="px-6 py-12">
        <div className="max-w-6xl mx-auto">

          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-slate-900">
              Popular Schemes
            </h3>

            <button
              onClick={() => router.push("/schemes")}
              className="text-sm text-teal-700 hover:underline"
            >
              View All
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-4">

            {demoSchemes.map((scheme) => (
              <div key={scheme.id} className="bg-white border border-slate-200 rounded-xl p-4 hover:shadow-md transition">

                <h4 className="text-sm font-semibold text-slate-900 mb-2">
                  {scheme.name}
                </h4>

                <p className="text-xs text-slate-600 mb-3">
                  {scheme.description}
                </p>

                <span className="text-[10px] px-2 py-1 bg-emerald-100 text-emerald-800 rounded">
                  {scheme.category}
                </span>

              </div>
            ))}

          </div>

        </div>
      </div>

      {/* TRUST */}
      <div className="px-6 py-10 bg-white border-t border-slate-200 text-center">

        <h3 className="text-lg font-semibold text-slate-900 mb-3">
          Trusted & Transparent Platform
        </h3>

        <p className="text-sm text-slate-600 mb-6">
          Only official scheme information. No intermediaries. No hidden charges.
        </p>

        <div className="grid md:grid-cols-3 gap-4 max-w-5xl mx-auto text-sm">

          {["Official Links Only", "Free Access", "Secure Platform"].map((item, i) => (
            <div key={i} className="bg-slate-50 border border-slate-200 rounded-lg p-4">
              ✔ {item}
            </div>
          ))}

        </div>

      </div>

      {/* CTA */}
      <div className="bg-teal-700 text-white px-6 py-16 text-center">

        <h3 className="text-xl md:text-2xl font-semibold mb-3">
          Discover Government Benefits You May Be Missing
        </h3>

        <p className="text-sm text-teal-100 mb-6">
          Create your profile and instantly find schemes you are eligible for — simple, fast, and free.
        </p>

        <div className="flex justify-center gap-3 flex-wrap">

          <button
            onClick={() => router.push("/register")}
            className="bg-white text-teal-700 px-6 py-2.5 rounded-md text-sm hover:bg-teal-50"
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

      </div>

      {/* FOOTER */}
      <div className="bg-white border-t border-slate-200 text-center text-xs text-slate-500 py-4">
        © 2026 Punjab Scheme Sahayak
      </div>

    </div>
  );
}