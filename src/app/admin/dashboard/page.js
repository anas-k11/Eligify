"use client";

import { useState, useEffect } from "react";
import { Search, Pencil, Trash2 } from "lucide-react";
import { fetchSchemes } from "@/services/schemeService";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { fetchUsers } from "@/services/fetchUsers";
import { fetchDocuments } from "@/services/fetchDocuments";
import SchemeForm from "@/components/form/schemeForm";

export default function Dashboard() {

  const [view, setView] = useState("overview");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const [users, setUsers] = useState([]);

  const [schemes, setSchemes] = useState([]);

  const [documents, setDocuments] = useState([]);

  const [results] = useState([]);

  const [editingScheme, setEditingScheme] = useState(null);
  const [formData, setFormData] = useState({});

  const verifiedUsers = users.filter(u => u.isVerified).length;
  const completedProfiles = users.filter(u => u.profileCompleted).length;
  const activeSchemes = schemes.filter(s => s.isActive).length;
  const eligibleCount = results.filter(r => r.isEligible).length;

  const router = useRouter();

  useEffect(() => {
      const token = localStorage.getItem("token");

      if (!token) {
          router.replace("/");
          return;
      }

      const getSchemes = async () => {
          try {
              const data = await fetchSchemes(router);

              if (!data || !Array.isArray(data)) {
                  setSchemes([]);
                  return;
              }

              setSchemes(data);

          } catch (error) {
              setSchemes([]);
              toast.error("Failed to load schemes.");
          } finally {
              setLoading(false);
          }
      };

      getSchemes();

  }, []);

  useEffect(() => {
      const token = localStorage.getItem("token");

      if (!token) {
          router.replace("/");
          return;
      }

      const getUsers = async () => {
          try {
              const data = await fetchUsers(router);

              if (!data || !Array.isArray(data)) {
                  setSchemes([]);
                  return;
              }

              setUsers(data);

          } catch (error) {
              setUsers([]);
              toast.error("Failed to load schemes.");
          } finally {
              setLoading(false);
          }
      };

      getUsers();

  }, []);

  useEffect(() => {
      const token = localStorage.getItem("token");

      if (!token) {
          router.replace("/");
          return;
      }

      const getDocuments = async () => {
          try {
              const data = await fetchDocuments(router);

              if (!data || !Array.isArray(data)) {
                  setDocuments([]);
                  return;
              }

              setDocuments(data);

          } catch (error) {
              setUsers([]);
              toast.error("Failed to load documents.");
          } finally {
              setLoading(false);
          }
      };

      getDocuments();

  }, []);

  const handleUpdateScheme = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`${baseURL}/api/admin/schemes/${editingScheme.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (data.success) {
        toast.success("Scheme updated");

        // update UI without refetch
        setSchemes(prev =>
          prev.map(s => s.id === editingScheme.id ? data.scheme : s)
        );

        setEditingScheme(null);
      } else {
        toast.error(data.message);
      }

    } catch (err) {
      toast.error("Update failed");
    }
  };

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
                      <Pencil
                        size={14}
                        className="text-slate-500 cursor-pointer"
                        onClick={() => {
                          setEditingScheme(s);
                          setFormData(s);
                        }}
                      />
                      <Trash2 size={14} className="text-red-500" />
                    </div>
                  </div>
                ))}
            </div>

          </div>
        )}

      {editingScheme && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <SchemeForm
            initialData={editingScheme}
            onCancel={() => setEditingScheme(null)}
            onSubmit={handleUpdateScheme}
          />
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