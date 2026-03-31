"use client";

import { useRouter } from "next/navigation";

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-white text-slate-800">

    {/* NAVBAR */}
    <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="w-full px-6 md:px-12 py-4 flex justify-between items-center">

        <div
          onClick={() => router.push("/")}
          className="cursor-pointer"
        >
          <h1 className="text-lg md:text-xl font-bold tracking-tight">
            <span className="text-slate-900">Punjab</span>{" "}
            <span className="text-indigo-600">Scheme</span>{" "}
            <span className="text-slate-900">Sahayak</span>
          </h1>
        </div>

        <div className="flex items-center gap-3">

          <button
            onClick={() => router.push("/schemes")}
            className="hidden md:block text-sm text-slate-600 hover:text-indigo-600 transition"
          >
            Schemes
          </button>

          <button
            onClick={() => router.push("/login")}
            className="text-sm text-slate-600 hover:text-indigo-600 transition"
          >
            Login
          </button>

          <button
            onClick={() => router.push("/register")}
            className="hidden md:block bg-indigo-600 text-white px-4 py-2 rounded-md text-sm hover:bg-indigo-700 shadow-sm"
          >
            Get Started
          </button>

        </div>

      </div>
    </div>

    {/* HERO */}
    <div className="relative h-130 flex items-center justify-center text-center overflow-hidden">

      <img
        src="/gov1.png"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative max-w-3xl px-6 text-white">

        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
          Find the Best Government Schemes — Instantly
        </h1>

        <p className="text-slate-200 mb-8 text-lg">
          Get personalized eligibility, benefit estimation, and AI-powered ranking
          for central and Punjab government schemes.
        </p>

        <div className="flex justify-center gap-4">
          <button
            onClick={() => router.push("/register")}
            className="bg-indigo-600 px-6 py-2.5 rounded-md text-white hover:bg-indigo-700 shadow-md"
          >
            Get Started
          </button>

          <button
            onClick={() => router.push("/schemes")}
            className="border border-white px-6 py-2.5 rounded-md hover:bg-white/10"
          >
            Browse Schemes
          </button>
        </div>

      </div>
    </div>

      {/* TRUST STRIP */}
      <div className="bg-indigo-50 text-indigo-800 text-center py-3 text-sm">
        AI-powered • Village-specific • 100% Free • No middlemen
      </div>

      {/* FEATURES (HIGHLIGHT) */}
      <div className="px-6 md:px-12 py-20 max-w-6xl mx-auto">

        <div className="grid md:grid-cols-3 gap-8">

          {[
            {
              title: "Eligibility Score",
              desc: "Get a personalized score (0–100%) for each scheme instantly",
            },
            {
              title: "AI Ranking",
              desc: "Top schemes ranked based on benefits and approval probability",
            },
            {
              title: "Benefit Estimation",
              desc: "Know how much financial benefit you can receive",
            },
          ].map((item, i) => (
            <div key={i} className="p-6 border rounded-xl">
              <h3 className="font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-slate-600">{item.desc}</p>
            </div>
          ))}

        </div>

      </div>

      {/* HOW IT WORKS */}
      <div className="bg-slate-50 py-20 px-6 md:px-12">
        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-2xl font-semibold mb-10">
            How It Works
          </h2>

          <div className="grid md:grid-cols-4 gap-6">

            {[
              "Enter your details",
              "Eligibility checked",
              "AI predicts approval",
              "Get ranked schemes",
            ].map((step, i) => (
              <div key={i} className="bg-white border rounded-lg p-5">
                <p className="text-indigo-600 font-semibold mb-1">
                  Step {i + 1}
                </p>
                <p className="text-sm">{step}</p>
              </div>
            ))}

          </div>

        </div>
      </div>

      {/* SYSTEM CAPABILITIES */}
      <div className="px-6 md:px-12 py-20 max-w-6xl mx-auto">

        <h2 className="text-2xl font-semibold mb-8 text-center">
          What Makes This System Powerful
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          {[
            "Rule-based inference engine (IF–THEN logic)",
            "Machine learning model for prediction",
            "Village-specific filtering",
            "Document checklist generation",
            "Benefit calculation system",
            "Real-time ranking algorithm",
          ].map((item, i) => (
            <div key={i} className="border rounded-lg p-5">
              {item}
            </div>
          ))}

        </div>

      </div>

  {/* CTA */}
  <div className="relative bg-linear-to-r from-indigo-600 to-indigo-700 text-white py-24 px-6 text-center overflow-hidden">

    {/* subtle background glow */}
    <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-100 h-100 bg-white/10 rounded-full blur-3xl"></div>

    <div className="relative max-w-2xl mx-auto">

      <h3 className="text-3xl font-semibold mb-4">
        Discover Schemes You Actually Qualify For
      </h3>

      <p className="text-indigo-100 mb-8">
        Stop searching manually. Let AI find the best government benefits for you in seconds.
      </p>

      <div className="flex justify-center gap-4 flex-wrap">

        <button
          onClick={() => router.push("/register")}
          className="bg-white text-indigo-700 px-6 py-3 rounded-md font-medium hover:bg-slate-100 shadow-md"
        >
          Create Free Account
        </button>

        <button
          onClick={() => router.push("/schemes")}
          className="border border-white px-6 py-3 rounded-md hover:bg-white/10"
        >
          Explore Schemes
        </button>

      </div>

    </div>
  </div>

      {/* FOOTER */}
      <div className="text-center text-xs text-slate-500 py-6">
        © 2026 Punjab Scheme Sahayak
      </div>

    </div>
  );
}