"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";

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

 return (
  <div className="min-h-screen bg-[#f4f8fc] px-6 md:px-12 py-10">

    <div className="max-w-5xl mx-auto">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-semibold text-[#163b63] mb-1">
          Explore Government Schemes
        </h1>
        <p className="text-sm text-[#53697d]">
          Discover schemes and check your eligibility instantly
        </p>
      </div>

      {/* SEARCH + FILTER */}
      <div className="flex flex-col md:flex-row gap-3 mb-8">

        <input
          placeholder="Search schemes..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="flex-1 h-10 px-4 rounded-lg border bg-white text-sm outline-none"
        />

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

      {/* LIST */}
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
              className="bg-white rounded-xl border border-[#e2e8f0] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:shadow-md transition"
            >

              {/* LEFT */}
              <div className="flex-1">

                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs px-2 py-0.5 bg-blue-50 text-blue-600 rounded">
                    {scheme.category}
                  </span>
                </div>

                <h2 className="text-sm font-semibold text-[#183b5b]">
                  {scheme.name}
                </h2>

                <p className="text-xs text-[#53697d] mt-1 line-clamp-2">
                  {scheme.description}
                </p>

              </div>

              {/* RIGHT */}
              <div className="flex flex-col md:items-end gap-2">

                <div className="text-sm font-semibold text-green-600">
                  ₹ {scheme.benefitAmount || scheme.maxBenefit || "--"}
                </div>

                <div className="flex gap-2">

                  <button
                    onClick={() => router.push(`/schemes/${scheme.id}`)}
                    className="text-xs px-3 py-1.5 border rounded-md hover:bg-slate-50"
                  >
                    Details
                  </button>

                  <button
                    onClick={() => router.push("/register")}
                    className="text-xs px-3 py-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Check Eligibility
                  </button>

                </div>

              </div>

            </div>
          ))}

        </div>
      )}

      {/* PAGINATION */}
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
);
}