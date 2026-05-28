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
import Navbar from "@/components/navbar/navbar";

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
      q: "How does SchemeSetu find schemes for me?",
      a: "We analyze your profile details like age, income, location, and category, then match them with government scheme criteria using rule-based filtering and AI models.",
    },
    {
      q: "Is this platform free to use?",
      a: "Yes, SchemeSetu is completely free for users. There are no hidden charges or middlemen involved.",
    },
    {
      q: "How accurate are the eligibility results?",
      a: "Eligibility is calculated using structured rules and enhanced with intelligent eligibility scoring, giving you highly reliable results.",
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

     <Navbar/>

     <div className="relative h-[70vh] md:min-h-[92vh] flex items-center justify-center overflow-hidden">

      <img
        src="/gov1.png"
        className="absolute inset-0 w-full h-full object-cover md:scale-105 scale-100 blur-sm md:blur-0"
      />
        <div className="absolute inset-0 bg-linear-to-r from-[#071d34]/90 via-[#071d34]/60 to-transparent md:backdrop-blur-sm"></div>

        <div className="relative max-w-3xl px-6 text-white text-center">

          <h1 className="text-3xl md:text-5xl font-bold mb-5 leading-tight tracking-tight">
            Find the Best Government Schemes — Instantly
          </h1>

          <p className="text-white/90 mb-6 text-base md:text-lg leading-relaxed">
            Check your eligibility, discover relevant government schemes,
            and get intelligently ranked recommendations based on your profile.
          </p>

          <div className="flex justify-center gap-3 md:gap-4 flex-wrap">

            <button
              onClick={() => router.push("/register")}
              className="bg-amber-500 hover:bg-amber-600 px-5 md:px-6 py-2.5 md:py-3 rounded-lg font-semibold shadow-lg transition"
            >
              Get Started
            </button>

            <button
              onClick={() => router.push("/search")}
              className="border border-white/40 px-5 md:px-6 py-2.5 md:py-3 rounded-lg backdrop-blur hover:bg-white hover:text-black transition"
            >
              Browse Schemes
            </button>

          </div>

        </div>

      </div>

      <div id="about-section" className="px-6 md:px-12 py-10 max-w-6xl mx-auto space-y-24">

        <div className="grid md:grid-cols-2 gap-14 items-center">

          <div>

            <h2 className="text-2xl md:text-3xl font-semibold text-[#163b63] mb-4">
              About SchemeSetu
            </h2>

            <p className="text-[#53697d] text-sm leading-relaxed mb-5">
              SchemeSetu simplifies how citizens discover and access government schemes.
              Instead of navigating complex portals, the platform intelligently matches
              schemes based on your personal profile.
            </p>

            <p className="text-[#53697d] text-sm leading-relaxed mb-6">
              Using a rule-based eligibility engine enhanced with intelligent scoring,
              SchemeSetu helps users discover relevant schemes and ranks them based on
              profile compatibility and usefulness.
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
              { label: "Eligibility Engine", value: "AI Assisted" },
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
                  desc: "See how well your profile matches each scheme instantly.",
                  icon: Gauge,
                },
                {
                  title: "Smart Ranking",
                  desc: "Schemes are ranked based on relevance and eligibility strength.",
                  icon: Sparkles,
                },
                {
                  title: "Document Guidance",
                  desc: "Know which documents are required before applying.",
                  icon: FileText,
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
        Eligibility-based • Intelligent Ranking • 100% Free • No middlemen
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
                  desc: "Provide information like age, income, occupation, and category so the system understands your profile.",
                  icon: "🧑‍💼",
                },
                {
                  title: "Eligibility is checked",
                  desc: "Your profile is matched against government scheme criteria using a structured rule engine.",
                  icon: "✔️",
                },
                {
                  title: "Get eligibility scores",
                  desc: "Each scheme receives a compatibility score based on how well you meet its requirements.",
                  icon: "📈",
                },
                {
                  title: "Discover ranked schemes",
                  desc: "Relevant schemes are intelligently ranked so you can easily find the best options.",
                  icon: "🏆",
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
                title: "Rule-Based Eligibility",
                desc: "Matches users against real government eligibility conditions instantly.",
                icon: Cpu,
              },
              {
                title: "Eligibility Scoring",
                desc: "Provides a score showing how strongly you qualify for a scheme.",
                icon: Gauge,
              },
              {
                title: "Smart Ranking",
                desc: "Ranks schemes based on relevance and profile compatibility.",
                icon: Brain,
              },
              {
                title: "Personalized Discovery",
                desc: "Shows schemes tailored to your individual profile and needs.",
                icon: Search,
              },
              {
                title: "Document Guidance",
                desc: "Helps users understand required documents before applying.",
                icon: FileText,
              },
              {
                title: "Centralized Access",
                desc: "Explore multiple government schemes in one unified platform.",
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
                  Everything you need to know about using SchemeSetu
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
                  SchemeSetu
                </h3>

                <p className="text-sm text-[#53697d] leading-relaxed max-w-md">
                  Discover government schemes tailored to your profile with intelligent
                  filtering, eligibility insights and intelligently ranked recommendations
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">

              <div>
                <p className="font-medium text-[#163b63] mb-3">
                  Platform
                </p>

                <div className="flex flex-col gap-2 text-[#53697d]">

                  <button
                    onClick={() => router.push("/")}
                    className="hover:text-black cursor-pointer text-left transition"
                  >
                    Home
                  </button>

                  <button
                    onClick={() => router.push("/search")}
                    className="hover:text-black cursor-pointer text-left transition"
                  >
                    Schemes
                  </button>

                  <button
                    onClick={() => {

                      const section =
                        document.getElementById("about-section");

                      if (section) {

                        window.scrollTo({
                          top: section.offsetTop - 90,
                          behavior: "smooth",
                        });

                      }

                    }}
                    className="hover:text-black cursor-pointer text-left transition"
                  >
                    About
                  </button>

                </div>
              </div>

                <div>
                  <p className="font-medium text-[#163b63] mb-3">Features</p>
                  <div className="flex flex-col gap-2 text-[#53697d]">
                    <span>Eligibility Check</span>
                    <span>AI Ranking</span>
                    <span>Benefit Insights</span>
                  </div>
                </div>

                <div>
                  <p className="font-medium text-[#163b63] mb-3">Contact</p>
                  <div className="flex flex-col gap-2 text-[#53697d]">
                    <span>daemon11irving@gmail.com</span>
                    <span>Punjab, India</span>
                  </div>
                </div>

              </div>

            </div>

            <div className="mt-12 border-t pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

              <p className="text-xs text-[#7b8a9a]">
                © 2026 SchemeSetu • Built to simplify scheme discovery
              </p>

              <div className="flex gap-5 text-xs text-[#7b8a9a]">

                <span className="hover:text-black transition cursor-pointer">
                  Built for citizens
                </span>

                <span className="hover:text-black transition cursor-pointer">
                  100% Free
                </span>

                <span className="hover:text-black transition cursor-pointer">
                  No middlemen
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}