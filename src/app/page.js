"use client";

import { useRouter } from "next/navigation";

import { useState } from "react";

import {
  Search,
  Cpu,
  Brain,
  MapPin,
  FileText,
  IndianRupee,
  BarChart3,
} from "lucide-react";

import {
  Sprout,
  GraduationCap,
  HeartPulse,
  Briefcase,
  Home,
  Wallet,
  Users,
  HandHeart,
} from "lucide-react";

import { Gauge, Sparkles, Menu, X, ChevronDown } from "lucide-react";

export default function LandingPage() {
  const router = useRouter();

  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);

  const categories = [
  { name: "Agriculture", icon: Sprout },
  { name: "Education", icon: GraduationCap },
  { name: "Health", icon: HeartPulse },
  { name: "Employment", icon: Briefcase },
  { name: "Housing", icon: Home },
  { name: "Pension", icon: Wallet },
  { name: "Women Empowerment", icon: Users },
  { name: "Social Welfare", icon: HandHeart },
];

  const faqs = [
    {
      q: "How does YojanaSetu find schemes for me?",
      a: "We analyze your profile details like age, income, location, and category, then match them with government scheme criteria using rule-based filtering and AI models.",
    },
    {
      q: "Is this platform free to use?",
      a: "Yes, YojanaSetu is completely free for users. There are no hidden charges or middlemen involved.",
    },
    {
      q: "How accurate are the eligibility results?",
      a: "Eligibility is calculated using structured rules and enhanced with machine learning predictions, giving you highly reliable results.",
    },
    {
      q: "Can I apply for schemes directly from here?",
      a: "We provide direct links to official application portals so you can apply safely without intermediaries.",
    },
    {
      q: "Do I need to upload documents?",
      a: "Not necessarily. We guide you on required documents, but you only submit them on official government portals.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#d6dadd] text-[#282727] font-sans">

    <>
      <div className="sticky top-0 z-50 bg-linear-to-r from-[#eef5fb] to-[#e6f0fa] backdrop-blur-md border-b border-[#e2e8f0] shadow-sm">

        <div className="px-4 md:px-12 py-3.5 flex items-center justify-between">

          <div
            onClick={() => router.push("/")}
            className="cursor-pointer text-lg font-semibold text-[#163b63]"
          >
            <h1 className="text-2xl font-bold">
              <span className="text-[#163b63]">Yojana</span>
              <span className="text-yellow-300">Setu</span>
            </h1>
          </div>

          <div className="hidden md:flex flex-1 justify-center">
            <div className="flex items-center w-full max-w-md bg-white border rounded-lg px-3 py-2 shadow-sm">
              <Search size={16} className="text-slate-500 mr-2" />
              <input
                placeholder="Search schemes"
                className="bg-transparent w-full text-sm outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">

            <button
              onClick={() => setSearchOpen(true)}
              className="md:hidden p-2 rounded-md hover:bg-black/5"
            >
              <Search size={18} />
            </button>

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

      {searchOpen && (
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

          <div className="absolute top-16 right-4 w-56 bg-white rounded-xl shadow-lg border border-[#e2e8f0] p-4 animate-in fade-in slide-in-from-top-2 duration-200">

            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-medium text-[#163b63]">
                Menu
              </span>
              <button onClick={() => setMenuOpen(false)}>
                <X size={16} />
              </button>
            </div>

            <div className="flex flex-col gap-3 text-sm">

              <button
                onClick={() => {
                  router.push("/");
                  setMenuOpen(false);
                }}
                className="text-left hover:text-black text-slate-600"
              >
                Home
              </button>

              <button
                onClick={() => {
                  router.push("/search");
                  setMenuOpen(false);
                }}
                className="text-left hover:text-black text-slate-600"
              >
                Schemes
              </button>

              <button
                onClick={() => {
                  router.push("/login");
                  setMenuOpen(false);
                }}
                className="text-left hover:text-black text-slate-600"
              >
                Login
              </button>

              <button
                onClick={() => {
                  router.push("/register");
                  setMenuOpen(false);
                }}
                className="bg-[#1e4f7a] text-white px-3 py-2 rounded-md text-sm mt-2"
              >
                Get Started
              </button>

            </div>

          </div>

        </div>
      )}

    </>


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
            for central and state government schemes.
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
               router.push("/search")
              }}
              className="border border-white/40 px-6 py-3 rounded-lg backdrop-blur hover:bg-white hover:text-black transition"
            >
              Browse Schemes
            </button>
          </div>

        </div>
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

      <div className="bg-blue-100 text-blue-800 text-center py-3 text-sm font-medium">
        AI-powered • State-specific • 100% Free • No middlemen
      </div>

      <div className="bg-[#f4f8fc] py-20 px-6 md:px-12">

        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-14">
            <h2 className="text-2xl md:text-3xl font-semibold text-[#163b63] mb-3">
              Find Schemes by Category
            </h2>
            <p className="text-sm text-[#53697d] max-w-xl mx-auto">
              Explore government schemes tailored to your needs by selecting a category.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-y-12 gap-x-6">

            {categories.map((cat, i) => {
              const Icon = cat.icon;

              return (
                <button
                  key={i}
                  className="group flex flex-col items-center text-center gap-4 transition"
                >

                  <div className="w-18 h-18 flex items-center justify-center rounded-2xl bg-white shadow-sm group-hover:shadow-md group-hover:scale-105 transition">

                    <Icon size={28} className="text-[#185286]" />

                  </div>

                  <p className="text-sm font-medium text-[#183b5b] group-hover:text-black">
                    {cat.name}
                  </p>

                </button>
              );
            })}

          </div>

        </div>

      </div>

      <div className=" py-16 px-5 md:px-12">
        <div className="max-w-5xl mx-auto">

          <h2 className="text-2xl md:text-3xl font-semibold text-center text-[#163b63] mb-14">
            How It Works
          </h2>

          <div className="flex flex-col gap-16 md:relative">

            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-white -translate-x-1/2"></div>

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

      <div className="px-6 md:px-12 py-20 max-w-6xl mx-auto bg-[#f4f8fc]">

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



      <div className="relative bg-[#e2e8f0] ">

        <div className="absolute top-0 left-0 w-full h-20 bg-[#e2e8f0] -skew-y-2 origin-top-left"></div>

        <div className="relative px-6 md:px-12 py-24 max-w-6xl mx-auto">

          <div className="grid md:grid-cols-2 gap-16 items-start">

            <div>

              <div className="mb-12">
                <h2 className="text-2xl md:text-3xl font-semibold text-[#163b63] mb-3">
                  Frequently Asked Questions
                </h2>
                <p className="text-sm text-[#53697d]">
                  Everything you need to know about using YojanaSetu
                </p>
              </div>

              <div className="space-y-4">
                {faqs.map((item, i) => {
                  const isOpen = openIndex === i;

                  return (
                    <div
                      key={i}
                      className="rounded-xl bg-white/80 backdrop-blur border border-[#e2e8f0]/70 shadow-sm hover:shadow-md transition"
                    >
                      <button
                        onClick={() => setOpenIndex(isOpen ? null : i)}
                        className="w-full flex justify-between items-center px-5 py-4 text-left"
                      >
                        <span className="text-sm font-medium text-[#183b5b]">
                          {item.q}
                        </span>

                        <ChevronDown
                          size={18}
                          className={`transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <div
                        className={`overflow-hidden transition-all duration-300 ${
                          isOpen ? "max-h-40 px-5 pb-4" : "max-h-0 px-5"
                        }`}
                      >
                        <p className="text-sm text-[#53697d] leading-relaxed">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-10 text-sm text-[#53697d]">
                Still have questions?{" "}
                <button className="text-blue-600 hover:underline font-medium">
                  Contact support
                </button>
              </div>

            </div>

            <div className="hidden md:flex items-center justify-center relative">

              <div className="absolute w-72 h-72 bg-blue-200/30 blur-3xl rounded-full animate-pulse"></div>

              <div className="relative text-[350px] font-bold text-[#e6eef6] animate-[floatSmooth_3s_linear_infinite] select-none">
                ?
              </div>

            </div>

          </div>

        </div>

        <style jsx>{`
          @keyframes floatSmooth {
            0%   { transform: translateY(0px); }
            50%  { transform: translateY(-14px); }
            100% { transform: translateY(0px); }
          }
        `}</style>

      </div>


      <div className="relative">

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