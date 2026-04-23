"use client";

import { useRouter } from "next/navigation";

import {
  Search,
  Cpu,
  Brain,
  MapPin,
  FileText,
  IndianRupee,
  BarChart3,
} from "lucide-react";

import { Gauge, Sparkles } from "lucide-react";

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#d6dadd] text-[#282727] font-sans">

    <div className="sticky top-0 z-50 bg-gradient-to-r from-[#eef5fb] to-[#e6f0fa] backdrop-blur-md border-b border-[#e2e8f0] shadow-sm">

      <div className="px-4 md:px-12 py-3 flex items-center gap-3">

        <div
          onClick={() => router.push("/")}
          className="cursor-pointer text-base md:text-xl font-semibold text-[#163b63] whitespace-nowrap"
        >
          YojanaSetu
        </div>

        <div className="flex-1 flex justify-center">

          <div className="flex items-center w-full max-w-md bg-[#f1f5f9] rounded-lg px-2 md:px-3 py-1.5 md:py-2">

            <Search size={14} className="text-slate-400 mr-1 md:mr-2" />

            <input
              placeholder="Search"
              className="bg-transparent w-full text-xs md:text-sm outline-none placeholder:text-slate-400"
            />

          </div>

        </div>

        <div className="flex items-center gap-2 md:gap-4 text-sm whitespace-nowrap">

          <button
            onClick={() => {
              const section = document.getElementById("schemes-section");
              section?.scrollIntoView({ behavior: "smooth" });
            }}
            className="hidden md:block text-slate-600 hover:text-black"
          >
            Schemes
          </button>

          <button
            onClick={() => router.push("/login")}
            className="text-slate-600 hover:text-black text-xs md:text-sm"
          >
            Login
          </button>

          <button
            onClick={() => router.push("/register")}
            className="hidden sm:block bg-[#1e4f7a] text-white px-3 md:px-4 py-1.5 md:py-2 rounded-md text-xs md:text-sm"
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
              onClick={() => {
                const section = document.getElementById("schemes-section");
                section?.scrollIntoView({ behavior: "smooth" });
              }}
              className="border border-white/40 px-6 py-3 rounded-lg backdrop-blur hover:bg-white hover:text-black transition"
            >
              Browse Schemes
            </button>
          </div>

        </div>
      </div>

      <div id="schemes-section" className="px-6 md:px-12 py-20 max-w-6xl mx-auto scroll-mt-24">

        <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-center text-[#163b63]">
          Explore Schemes
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">

          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="bg-white border border-[#dbe5ee] rounded-xl p-5 shadow-sm hover:shadow-lg transition"
            >
              <h3 className="text-sm font-semibold text-[#183b5b] mb-2">
                Scheme Name
              </h3>

              <p className="text-xs text-[#53697d] mb-3">
                Short description of the scheme goes here.
              </p>

              <button className="text-blue-600 text-xs hover:underline">
                View Details
              </button>
            </div>
          ))}

        </div>

      </div>

      <div className="bg-blue-100 text-blue-800 text-center py-3 text-sm font-medium">
        AI-powered • State-specific • 100% Free • No middlemen
      </div>

      <div className="px-6 md:px-12 py-24 max-w-6xl mx-auto space-y-24">

        <div className="grid md:grid-cols-2 gap-14 items-center">

          <div>

            <h2 className="text-2xl md:text-3xl font-semibold text-[#163b63] mb-4">
              About YojanaSetu
            </h2>

            <p className="text-[#53697d] text-sm leading-relaxed mb-5">
              YojanaSetu simplifies how citizens discover and access government schemes.
              Instead of navigating complex portals, the platform intelligently matches
              schemes based on your personal profile.
            </p>

            <p className="text-[#53697d] text-sm leading-relaxed mb-6">
              Using rule-based filtering combined with machine learning, it evaluates
              eligibility, estimates benefits, and ranks schemes by real usefulness —
              helping you make faster, smarter decisions.
            </p>

            <div className="flex flex-wrap gap-5 text-sm text-[#163b63] font-medium">
              <span>✔ Personalized recommendations</span>
              <span>✔ AI-powered insights</span>
              <span>✔ No middlemen</span>
            </div>

          </div>

          <div className="grid grid-cols-2 gap-5">

            {[
              { label: "Schemes Covered", value: "100+" },
              { label: "Accuracy", value: "95%" },
              { label: "States", value: "All" },
              { label: "Cost", value: "Free" },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-5 text-center shadow-sm border border-[#eef2f6]"
              >
                <p className="text-xl font-semibold text-[#183b5b]">
                  {item.value}
                </p>
                <p className="text-xs text-[#64748b] mt-1">
                  {item.label}
                </p>
              </div>
            ))}

          </div>

        </div>

        <div className="w-24 h-0.5 bg-[#e2e8f0] mx-auto"></div>

        <div className="text-center">

          <h2 className="text-2xl md:text-3xl font-semibold text-[#163b63] mb-3">
            Built to Guide You Better
          </h2>

          <p className="text-sm text-[#53697d] max-w-xl mx-auto mb-14">
            Powerful tools designed to help you discover, evaluate, and choose the right government schemes effortlessly.
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">

            {[
              {
                title: "Eligibility Score",
                desc: "See exactly how well you match each scheme’s criteria.",
                icon: Gauge,
              },
              {
                title: "AI Ranking",
                desc: "Schemes are ranked by benefit, fit, and approval likelihood.",
                icon: Sparkles,
              },
              {
                title: "Benefit Estimation",
                desc: "Understand the real financial value before applying.",
                icon: IndianRupee,
              },
            ].map((item, i) => {
              const Icon = item.icon;

              return (
                <div key={i} className="flex flex-col items-center text-center">

                  <div className="w-14 h-14 flex items-center justify-center rounded-full bg-white shadow-sm border mb-4">
                    <Icon size={22} className="text-[#185286]" />
                  </div>

                  <h3 className="font-semibold text-[#183b5b] text-base mb-2">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#53697d] leading-relaxed max-w-xs">
                    {item.desc}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

      </div>

      <div className="bg-[#f4f8fc] py-16 px-5 md:px-12">
        <div className="max-w-5xl mx-auto">

          <h2 className="text-2xl md:text-3xl font-semibold text-center text-[#163b63] mb-14">
            How It Works
          </h2>

          <div className="flex flex-col gap-16 md:relative">

            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#dbe5ee] -translate-x-1/2"></div>

            {[
              {
                title: "Enter your details",
                desc: "Provide basic information like age, income, occupation, and location so the system understands your profile accurately.",
                icon: "🧑‍💼",
              },
              {
                title: "Eligibility checked",
                desc: "Your data is instantly matched against multiple government scheme rules using structured filtering logic.",
                icon: "✔️",
              },
              {
                title: "AI predicts approval",
                desc: "Machine learning models estimate your approval probability based on historical patterns and eligibility strength.",
                icon: "🤖",
              },
              {
                title: "Get ranked schemes",
                desc: "Schemes are ranked by benefit value, eligibility score, and approval likelihood so you see the best first.",
                icon: "📊",
              },
            ].map((step, i) => (

              <div key={i}>

                <div className="md:hidden text-center max-w-sm mx-auto">
                  <div className="w-14 h-14 mx-auto mb-3 flex items-center justify-center rounded-full bg-white shadow border text-xl">
                    {step.icon}
                  </div>
                  <p className="text-sm font-medium text-[#183b5b]">
                    {step.title}
                  </p>
                  <p className="text-sm text-[#53697d] mt-1 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="hidden md:grid grid-cols-3 items-center gap-6">

                  <div className={`text-right ${i % 2 !== 0 && "invisible"}`}>
                    <div className="max-w-sm ml-auto">
                      <p className="text-sm font-medium text-[#183b5b]">
                        {step.title}
                      </p>
                      <p className="text-sm text-[#53697d] mt-1 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <div className="w-14 h-14 flex items-center justify-center rounded-full bg-white shadow border text-xl z-10">
                      {step.icon}
                    </div>
                  </div>

                  <div className={`${i % 2 === 0 && "invisible"}`}>
                    <div className="max-w-sm">
                      <p className="text-sm font-medium text-[#183b5b]">
                        {step.title}
                      </p>
                      <p className="text-sm text-[#53697d] mt-1 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>
      </div>


      <div className="px-6 md:px-12 py-20 max-w-6xl mx-auto">

        <h2 className="text-2xl md:text-3xl font-semibold mb-12 text-center text-[#163b63]">
          What Makes This System Powerful
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">

          {[
            {
              title: "Smart Rule Engine",
              desc: "Evaluates eligibility instantly using structured government criteria.",
              icon: Cpu,
            },
            {
              title: "AI Predictions",
              desc: "Estimates approval chances using machine learning models.",
              icon: Brain,
            },
            {
              title: "Location Filtering",
              desc: "Shows only schemes relevant to your state and district.",
              icon: MapPin,
            },
            {
              title: "Document Guidance",
              desc: "Generates required documents list for each scheme.",
              icon: FileText,
            },
            {
              title: "Benefit Insights",
              desc: "Calculates expected financial benefit for users.",
              icon: IndianRupee,
            },
            {
              title: "Real-time Ranking",
              desc: "Ranks schemes based on eligibility and usefulness.",
              icon: BarChart3,
            },
          ].map((item, i) => {
            const Icon = item.icon;

            return (
              <div key={i} className="flex items-start gap-4">

                <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-white shadow-sm border">
                  <Icon size={18} className="text-[#185286]" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#183b5b] mb-1">
                    {item.title}
                  </p>
                  <p className="text-sm text-[#53697d] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

              </div>
            );
          })}

        </div>

      </div>

      <div className="mt-20 px-6 md:px-12">

        <div className="max-w-5xl mx-auto relative rounded-3xl overflow-hidden">

          <div className="absolute inset-0 bg-linear-to-br from-[#1e4f7a] via-[#2e6da4] to-[#3b82f6]"></div>

          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-125 h-75 bg-white/10 blur-3xl rounded-full"></div>

          <div className="relative px-8 md:px-14 py-16 md:py-20 text-center text-white">

            <h3 className="text-3xl md:text-4xl font-semibold mb-4 leading-tight">
              Discover Schemes You Actually Qualify For
            </h3>

            <p className="text-white/90 mb-10 text-lg leading-relaxed max-w-2xl mx-auto">
              Let AI match you with the most beneficial government schemes based on your profile — instantly and accurately.
            </p>

            <div className="flex justify-center gap-4 flex-wrap mb-8">

              <button
                onClick={() => router.push("/register")}
                className="bg-white text-[#1e4f7a] px-7 py-3.5 rounded-lg font-medium shadow-lg hover:shadow-xl hover:scale-[1.03] transition"
              >
                Create Free Account
              </button>

              <button
                onClick={() => {
                  const section = document.getElementById("schemes-section");
                  section?.scrollIntoView({ behavior: "smooth" });
                }}
                className="border border-white/40 px-7 py-3.5 rounded-lg hover:bg-white/10 transition"
              >
                Explore Schemes
              </button>

            </div>

          </div>

        </div>

      </div>

      <div className="mt-24 relative">

        <div className="absolute top-0 left-0 w-full h-16 bg-white -rotate-2 origin-top-left"></div>

        <div className="bg-white pt-24 pb-16 px-6 md:px-12">

          <div className="max-w-6xl mx-auto">

            <div className="grid md:grid-cols-2 gap-12">

              <div>
                <h3 className="text-lg font-semibold text-[#163b63] mb-3">
                  YojanaSetu
                </h3>

                <p className="text-sm text-[#53697d] leading-relaxed max-w-md">
                  Discover government schemes tailored to your profile with intelligent
                  filtering, eligibility insights, and AI-powered ranking.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">

                <div>
                  <p className="font-medium text-[#163b63] mb-3">Platform</p>
                  <div className="flex flex-col gap-2 text-[#53697d]">
                    <span className="hover:text-black cursor-pointer">Home</span>
                    <span className="hover:text-black cursor-pointer">Schemes</span>
                    <span className="hover:text-black cursor-pointer">About</span>
                  </div>
                </div>

                <div>
                  <p className="font-medium text-[#163b63] mb-3">Features</p>
                  <div className="flex flex-col gap-2 text-[#53697d]">
                    <span>Eligibility Check</span>
                    <span>AI Ranking</span>
                    <span>Benefit Estimation</span>
                  </div>
                </div>

                <div>
                  <p className="font-medium text-[#163b63] mb-3">Contact</p>
                  <div className="flex flex-col gap-2 text-[#53697d]">
                    <span>support@yojanasetu.com</span>
                    <span>Punjab, India</span>
                  </div>
                </div>

              </div>

            </div>

            <div className="mt-12 border-t pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

              <p className="text-xs text-[#7b8a9a]">
                © 2026 YojanaSetu. All rights reserved.
              </p>

              <div className="flex gap-5 text-xs text-[#7b8a9a]">
                <span className="hover:text-black cursor-pointer">Privacy</span>
                <span className="hover:text-black cursor-pointer">Terms</span>
                <span className="hover:text-black cursor-pointer">Support</span>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}