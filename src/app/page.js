"use client";

import { useRouter } from "next/navigation";

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#d6dadd] text-[#282727] font-sans">

      <div className="sticky top-0 z-50 backdrop-blur bg-linear-to-r from-[#9dc3e6] to-[#cfdbe6] border-b border-black/10 shadow-sm">
        <div className="w-full px-6 md:px-12 py-3 flex justify-between items-center">

          <div
            onClick={() => router.push("/")}
            className="cursor-pointer flex items-center gap-2"
          >
            <span className="text-lg md:text-xl font-semibold tracking-tight text-black">
              Punjab Scheme Sahayak
            </span>
          </div>

          <div className="flex items-center gap-4">

            <button
              onClick={() => router.push("/schemes")}
              className="hidden md:block text-sm text-slate-700 hover:text-black transition"
            >
              Schemes
            </button>

            <button
              onClick={() => router.push("/login")}
              className="text-sm text-slate-700 hover:text-black transition"
            >
              Login
            </button>

            <button
              onClick={() => router.push("/register")}
              className="hidden md:block bg-linear-to-r from-[#1e4f7a] to-[#2e6da4] text-white px-4 py-2 rounded-lg text-sm shadow hover:scale-105 hover:shadow-md transition"
            >
              Get Started
            </button>

          </div>
        </div>
      </div>

      <div className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">

        <img
          src="/gov1.png"
          className="absolute inset-0 w-full h-full object-cover object-center scale-105"
        />

        <div className="absolute inset-0 bg-linear-to-r from-[#071d34]/90 via-[#071d34]/60 to-transparent backdrop-blur-sm"></div>

        <div className="relative max-w-3xl px-6 text-white text-center">

          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight tracking-tight">
            Find the Best Government Schemes — Instantly
          </h1>

          <p className="text-white/90 mb-8 text-lg leading-relaxed">
            Get personalized eligibility, benefit estimation, and AI-powered ranking
            for central and Punjab government schemes.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <button
              onClick={() => router.push("/register")}
              className="bg-amber-500 hover:bg-amber-600 px-6 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition"
            >
              Get Started
            </button>

            <button
              onClick={() => router.push("/schemes")}
              className="border border-white/40 px-6 py-3 rounded-lg backdrop-blur hover:bg-white hover:text-black transition"
            >
              Browse Schemes
            </button>
          </div>

        </div>
      </div>

      <div className="bg-blue-100 text-blue-800 text-center py-3 text-sm font-medium">
        AI-powered • Village-specific • 100% Free • No middlemen
      </div>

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
            <div
              key={i}
              className="bg-white p-6 rounded-2xl border border-[#dbe5ee] shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
            >
              <h3 className="font-semibold mb-2 text-[#183b5b] text-lg">{item.title}</h3>
              <p className="text-sm text-[#53697d] leading-relaxed">{item.desc}</p>
            </div>
          ))}

        </div>

      </div>

      <div className="bg-[#f4f8fc] py-20 px-6 md:px-12">
        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-2xl md:text-3xl font-semibold mb-10 text-[#163b63]">
            How It Works
          </h2>

          <div className="grid md:grid-cols-4 gap-6">

            {[
              "Enter your details",
              "Eligibility checked",
              "AI predicts approval",
              "Get ranked schemes",
            ].map((step, i) => (
              <div
                key={i}
                className="bg-white border border-[#dbe5ee] rounded-xl p-5 shadow-sm hover:shadow-md transition"
              >
                <p className="text-[#185286] font-semibold mb-1">
                  Step {i + 1}
                </p>
                <p className="text-sm text-[#53697d]">{step}</p>
              </div>
            ))}

          </div>

        </div>
      </div>

      <div className="px-6 md:px-12 py-20 max-w-6xl mx-auto">

        <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-center text-[#163b63]">
          What Makes This System Powerful
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          {[
            "Rule-based inference engine",
            "Machine learning model for prediction",
            "State-specific filtering",
            "Document checklist generation",
            "Benefit calculation system",
            "Real-time ranking algorithm",
          ].map((item, i) => (
            <div
              key={i}
              className="border border-[#dbe5ee] rounded-xl p-5 bg-white shadow-sm hover:shadow-md transition"
            >
              {item}
            </div>
          ))}

        </div>

      </div>

      <div className="relative bg-linear-to-r from-[#1e4f7a] to-[#2e6da4] text-white py-24 px-6 text-center overflow-hidden">

        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-100 h-100 bg-white/10 rounded-full blur-3xl"></div>

        <div className="relative max-w-2xl mx-auto">

          <h3 className="text-3xl font-semibold mb-4">
            Discover Schemes You Actually Qualify For
          </h3>

          <p className="text-white/90 mb-8 leading-relaxed">
            Stop searching manually. Let AI find the best government benefits for you in seconds.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">

            <button
              onClick={() => router.push("/register")}
              className="bg-white text-[#1e4f7a] px-6 py-3 rounded-md font-medium hover:bg-slate-100 shadow-md hover:shadow-lg transition"
            >
              Create Free Account
            </button>

            <button
              onClick={() => router.push("/schemes")}
              className="border border-white px-6 py-3 rounded-md hover:bg-white/10 transition"
            >
              Explore Schemes
            </button>

          </div>

        </div>
      </div>

      <div className="text-center text-xs text-slate-500 py-6">
        © 2026 Punjab Scheme Sahayak
      </div>

    </div>
  );
}