"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import Navbar from "@/components/navbar/navbar";

export default function SchemesPage() {
  const baseURL = process.env.NEXT_PUBLIC_BASE_URL;
  const router = useRouter();

  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");

  const [page, setPage] = useState(1);
  const ITEMS_PER_PAGE = 10;

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        const res = await fetch(`${baseURL}/api/scheme's`);
        const data = await res.json();

        console.log(data.schemes);

        if (data.success) {
          setSchemes(data.schemes || []);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchSchemes();
  }, []);

  const filteredSchemes = useMemo(() => {
    let data = [...schemes];

    if (search) {
      data = data.filter((s) =>
        s.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category) {
      data = data.filter((s) => s.category === category);
    }

    if (sort === "high") {
      data.sort(
        (a, b) =>
          (b.benefitAmount || b.maxBenefit || 0) -
          (a.benefitAmount || a.maxBenefit || 0)
      );
    }

    if (sort === "low") {
      data.sort(
        (a, b) =>
          (a.benefitAmount || a.maxBenefit || 0) -
          (b.benefitAmount || b.maxBenefit || 0)
      );
    }

    return data;
  }, [schemes, search, category, sort]);

  const totalPages = Math.ceil(filteredSchemes.length / ITEMS_PER_PAGE);

  const paginatedSchemes = filteredSchemes.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  const getSchemeRegion = (scheme) => {
    return scheme.state ?? "Pan India";
  };

  const getBenefitText = (scheme) => {
    if (scheme.benefitAmount || scheme.maxBenefit) {
      return `₹ ${scheme.benefitAmount || scheme.maxBenefit}`;
    }

    switch (scheme.benefitType) {
      case "CASH_TRANSFER":
        return "Financial Assistance";
      case "SUBSIDY":
        return "Subsidy Available";
      case "SCHOLARSHIP":
        return "Scholarship Support";
      case "PENSION":
        return "Monthly Pension";
      case "LOAN_SUBSIDY":
        return "Loan Subsidy";
      default:
        return "Benefit Available";
    }
  };

 return (

  <>
  
  <Navbar showSearch={false}/>

  <div className="min-h-screen bg-[#f4f8fc] px-6 md:px-12 py-10">

    <div className="max-w-5xl mx-auto">

      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-semibold text-[#163b63] mb-1">
          Explore Government Schemes
        </h1>
        <p className="text-sm text-[#53697d]">
          Discover schemes and check your eligibility instantly
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-3 mb-8">

        <div className="flex items-center bg-white border rounded-lg px-4 h-10 md:h-10">

          <Search size={16} className="text-slate-400 mr-2" />

          <input
            placeholder="Search schemes..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-157 bg-transparent outline-none text-base md:text-sm"
          />
          

        </div>

        <select
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
          className="h-10 px-3 rounded-lg border bg-white text-sm"
        >
          <option value="">All Categories</option>
          <option value="AGRICULTURE">Agriculture</option>
          <option value="EDUCATION">Education</option>
          <option value="HEALTH">Health</option>
          <option value="EMPLOYMENT">Employment</option>
          <option value="HOUSING">Housing</option>
          <option value="PENSION">Pension</option>
          <option value="WOMEN_EMPOWERMENT">Women Empowerment</option>
          <option value="SOCIAL_WELFARE">Social Welfare</option>
        </select>

        <select
          onChange={(e) => {
            setSort(e.target.value);
            setPage(1);
          }}
          className="h-10 px-3 rounded-lg border bg-white text-sm"
        >
          <option value="">Sort</option>
          <option value="high">High → Low</option>
          <option value="low">Low → High</option>
        </select>

      </div>

      {loading ? (
        <p className="text-center text-sm text-[#53697d] mt-20">
          Loading...
        </p>
      ) : paginatedSchemes.length === 0 ? (
        <p className="text-center text-sm text-[#53697d] mt-20">
          No schemes found
        </p>
      ) : (
        <div className="space-y-4">

          {paginatedSchemes.map((scheme) => (
          <div
            key={scheme.id}
            className="bg-white rounded-xl border border-[#e2e8f0] p-4 md:p-5 flex flex-col gap-4 hover:shadow-md transition"
          >

            <div className="flex flex-wrap items-center gap-2">

              <span className="text-[11px] px-2 py-0.5 bg-blue-50 text-blue-600 rounded">
                {scheme.category}
              </span>

              <span className="text-[11px] px-2 py-0.5 bg-slate-100 text-slate-600 rounded">
                {getSchemeRegion(scheme)}
              </span>

            </div>

            <h2 className="text-sm md:text-base font-semibold text-[#183b5b] leading-snug">
              {scheme.name}
            </h2>

            <p className="text-xs md:text-sm text-[#53697d] line-clamp-2">
              {scheme.description}
            </p>

            <div className="flex flex-wrap gap-2 text-[11px]">

              {scheme.minAge && (
                <span className="bg-slate-100 px-2 py-1 rounded">
                  Age {scheme.minAge}+
                </span>
              )}

              {scheme.maxIncome && (
                <span className="bg-slate-100 px-2 py-1 rounded">
                  ≤ ₹{scheme.maxIncome}
                </span>
              )}

              {scheme.allowedGender && (
                <span className="bg-slate-100 px-2 py-1 rounded">
                  {scheme.allowedGender}
                </span>
              )}

              {scheme.farmerOnly && (
                <span className="bg-green-50 text-green-700 px-2 py-1 rounded">
                  Farmer
                </span>
              )}

              {scheme.widowOnly && (
                <span className="bg-pink-50 text-pink-700 px-2 py-1 rounded">
                  Widow
                </span>
              )}

              {scheme.disabilityRequired && (
                <span className="bg-purple-50 text-purple-700 px-2 py-1 rounded">
                  Disability
                </span>
              )}

            </div>

            <div className="flex items-center justify-between gap-3 flex-wrap">

              <div>
                <p className="text-sm font-semibold text-green-600">
                  {getBenefitText(scheme)}
                </p>
                <p className="text-[11px] text-[#64748b]">
                  {scheme.benefitType}
                </p>
              </div>

              <div className="flex gap-2 w-full sm:w-auto">

                <button
                  onClick={() => router.push(`/schemes/${scheme.id}`)}
                  className="flex-1 sm:flex-none text-xs px-3 py-2 border rounded-md hover:bg-slate-50"
                >
                  Details
                </button>

                <button
                  onClick={() => router.push("/register")}
                  className="flex-1 sm:flex-none text-xs px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Check Eligibility
                </button>

              </div>

            </div>

          </div>
          ))}

        </div>
      )}

      <div className="flex justify-center items-center gap-3 mt-10 text-sm">

        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 rounded border bg-white disabled:opacity-40"
        >
          Prev
        </button>

        <span className="text-[#53697d]">
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="px-3 py-1 rounded border bg-white disabled:opacity-40"
        >
          Next
        </button>

      </div>

    </div>
  </div>
  </>
);
}