"use client";

import { useState, useMemo } from "react";

export default function Search({ schemes = [] }) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const ITEMS_PER_PAGE = 10;

  const filteredSchemes = useMemo(() => {
    return schemes.filter((s) =>
      s.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [query, schemes]);

  const totalPages = Math.ceil(filteredSchemes.length / ITEMS_PER_PAGE);

  const paginatedSchemes = filteredSchemes.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  return (
    <div className="min-h-screen bg-[#f4f8fc] px-6 md:px-12 py-10">

      {/* HEADER */}
      <div className="mb-8 text-center">
        <h1 className="text-2xl md:text-3xl font-semibold text-[#163b63] mb-2">
          Explore Schemes
        </h1>
        <p className="text-sm text-[#53697d]">
          Search and browse government schemes tailored for you
        </p>
      </div>

      {/* SEARCH */}
      <div className="max-w-md mx-auto mb-10">
        <input
          placeholder="Search schemes..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(1);
          }}
          className="w-full px-4 py-2.5 rounded-lg border border-[#e2e8f0] bg-white text-sm outline-none focus:ring-2 focus:ring-blue-500/30"
        />
      </div>

      {/* LIST */}
      <div className="max-w-3xl mx-auto space-y-4">

        {paginatedSchemes.length === 0 ? (
          <p className="text-center text-sm text-[#53697d]">
            No schemes found
          </p>
        ) : (
          paginatedSchemes.map((scheme) => (
            <div
              key={scheme.id}
              className="bg-white p-5 rounded-xl border border-[#e2e8f0] shadow-sm hover:shadow-md transition"
            >

              <h2 className="text-sm font-semibold text-[#183b5b] mb-1">
                {scheme.name}
              </h2>

              <p className="text-xs text-[#53697d] line-clamp-2">
                {scheme.description}
              </p>

              <button className="mt-2 text-xs text-blue-600 hover:underline">
                View Details
              </button>

            </div>
          ))
        )}

      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-10 text-sm">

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
      )}

    </div>
  );
}