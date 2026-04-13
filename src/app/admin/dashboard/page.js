"use client";

import { useState } from "react";
import { Search, Pencil, Trash2 } from "lucide-react";

export default function AdminDashboard() {
  const [view, setView] = useState("overview");
  const [search, setSearch] = useState("");

  const [users] = useState([
    { id: "1", email: "user@gmail.com", role: "USER", isVerified: true, profileCompleted: true },
    { id: "2", email: "admin@gmail.com", role: "ADMIN", isVerified: true, profileCompleted: true },
  ]);

  const [schemes] = useState([
    { id: "1", name: "PM Kisan", category: "AGRICULTURE", benefitType: "CASH_TRANSFER", isActive: true },
    { id: "2", name: "Scholarship", category: "EDUCATION", benefitType: "SCHOLARSHIP", isActive: false },
  ]);

  const [documents] = useState([
    { id: "1", name: "Aadhar Card" },
    { id: "2", name: "Income Certificate" },
  ]);

  const [results] = useState([
    { id: "1", eligibilityScore: 0.82, mlProbability: 0.75, isEligible: true },
    { id: "2", eligibilityScore: 0.45, mlProbability: 0.5, isEligible: false },
  ]);

  const verifiedUsers = users.filter(u => u.isVerified).length;
  const completedProfiles = users.filter(u => u.profileCompleted).length;
  const activeSchemes = schemes.filter(s => s.isActive).length;
  const eligibleCount = results.filter(r => r.isEligible).length;

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="bg-white border-b px-6 py-4 flex justify-between items-center">
        <h1 className="text-lg font-semibold text-slate-800">Admin Dashboard</h1>

        <div className="flex gap-2 text-sm">
          {["overview","schemes","users","documents","analytics"].map((item) => (
            <button
              key={item}
              onClick={() => setView(item)}
              className={`px-3 py-1.5 rounded-md ${
                view === item ? "bg-blue-600 text-white" : "text-slate-600"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 max-w-6xl mx-auto space-y-6">

        {view === "overview" && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white border rounded-lg p-4">
                <p className="text-xs text-slate-500">Users</p>
                <p className="text-lg font-semibold">{users.length}</p>
              </div>

              <div className="bg-white border rounded-lg p-4">
                <p className="text-xs text-slate-500">Verified</p>
                <p className="text-lg font-semibold">{verifiedUsers}</p>
              </div>

              <div className="bg-white border rounded-lg p-4">
                <p className="text-xs text-slate-500">Schemes</p>
                <p className="text-lg font-semibold">{schemes.length}</p>
              </div>

              <div className="bg-white border rounded-lg p-4">
                <p className="text-xs text-slate-500">Active</p>
                <p className="text-lg font-semibold">{activeSchemes}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white border rounded-lg p-4">
                <p className="text-xs text-slate-500">Profiles Completed</p>
                <p className="text-lg font-semibold">{completedProfiles}</p>
              </div>

              <div className="bg-white border rounded-lg p-4">
                <p className="text-xs text-slate-500">Documents</p>
                <p className="text-lg font-semibold">{documents.length}</p>
              </div>

              <div className="bg-white border rounded-lg p-4">
                <p className="text-xs text-slate-500">Eligible Users</p>
                <p className="text-lg font-semibold">{eligibleCount}</p>
              </div>
            </div>
          </>
        )}

        {view === "schemes" && (
          <div className="bg-white border rounded-lg p-5">

            <div className="flex flex-col md:flex-row md:justify-between gap-3 mb-4">
              <div className="relative w-full md:w-1/3">
                <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search schemes"
                  className="w-full border pl-8 pr-3 py-2 rounded-md text-sm"
                />
              </div>

              <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm">
                Add Scheme
              </button>
            </div>

            <div className="divide-y">
              {schemes
                .filter((s) =>
                  s.name.toLowerCase().includes(search.toLowerCase())
                )
                .map((s) => (
                  <div key={s.id} className="flex justify-between items-center py-3">
                    <div>
                      <p className="text-sm font-medium">{s.name}</p>
                      <p className="text-xs text-slate-500">
                        {s.category} • {s.benefitType} • {s.isActive ? "Active" : "Inactive"}
                      </p>
                    </div>

                    <div className="flex gap-3">
                      <Pencil size={14} className="text-slate-500" />
                      <Trash2 size={14} className="text-red-500" />
                    </div>
                  </div>
                ))}
            </div>

          </div>
        )}

        {view === "users" && (
          <div className="bg-white border rounded-lg p-5">

            <div className="divide-y">
              {users.map((u) => (
                <div key={u.id} className="flex justify-between items-center py-3">
                  <div>
                    <p className="text-sm font-medium">{u.email}</p>
                    <p className="text-xs text-slate-500">
                      {u.role} • {u.isVerified ? "Verified" : "Unverified"}
                    </p>
                  </div>

                  <span className="text-xs bg-slate-100 px-2 py-1 rounded">
                    {u.profileCompleted ? "Complete" : "Incomplete"}
                  </span>
                </div>
              ))}
            </div>

          </div>
        )}

        {view === "documents" && (
          <div className="bg-white border rounded-lg p-5">

            <div className="divide-y">
              {documents.map((d) => (
                <div key={d.id} className="flex justify-between items-center py-3">
                  <p className="text-sm">{d.name}</p>
                  <Trash2 size={14} className="text-red-500" />
                </div>
              ))}
            </div>

          </div>
        )}

        {view === "analytics" && (
          <div className="grid md:grid-cols-3 gap-4">

            <div className="bg-white border rounded-lg p-4">
              <p className="text-xs text-slate-500">Avg Eligibility</p>
              <p className="text-lg font-semibold">
                {Math.round(results.reduce((a,b)=>a+b.eligibilityScore,0)/results.length*100)}%
              </p>
            </div>

            <div className="bg-white border rounded-lg p-4">
              <p className="text-xs text-slate-500">ML Confidence</p>
              <p className="text-lg font-semibold">
                {Math.round(results.reduce((a,b)=>a+b.mlProbability,0)/results.length*100)}%
              </p>
            </div>

            <div className="bg-white border rounded-lg p-4">
              <p className="text-xs text-slate-500">Eligible Users</p>
              <p className="text-lg font-semibold">{eligibleCount}</p>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}