"use client";

import { useState, useEffect } from "react";
import { Search, Pencil, Trash2 } from "lucide-react";
import { fetchSchemes } from "@/services/schemeService";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { fetchUsers } from "@/services/fetchUsers";
import { fetchDocuments } from "@/services/fetchDocuments";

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
          <div className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl p-6 shadow-lg">

            <h2 className="text-xl font-semibold mb-6">Edit Scheme</h2>

            <div className="mb-6">
              <h3 className="text-sm font-semibold text-slate-500 mb-3">Basic Info</h3>
              <div className="grid grid-cols-2 gap-4">

                <input
                  placeholder="Scheme Name"
                  value={formData.name || ""}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="border p-2 rounded"
                />

                <select
                  value={formData.category || ""}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="border p-2 rounded"
                >
                  <option value="">Select Category</option>
                  <option value="AGRICULTURE">Agriculture</option>
                  <option value="EDUCATION">Education</option>
                  <option value="HEALTH">Health</option>
                  <option value="PENSION">Pension</option>
                </select>

                <input
                  placeholder="State"
                  value={formData.state || ""}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="border p-2 rounded"
                />

                <input
                  placeholder="District"
                  value={formData.district || ""}
                  onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                  className="border p-2 rounded"
                />

                <textarea
                  placeholder="Description"
                  value={formData.description || ""}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="border p-2 rounded col-span-2"
                />

              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-sm font-semibold text-slate-500 mb-3">Benefits</h3>
              <div className="grid grid-cols-2 gap-4">

                <select
                  value={formData.benefitType || ""}
                  onChange={(e) => setFormData({ ...formData, benefitType: e.target.value })}
                  className="border p-2 rounded"
                >
                  <option value="">Benefit Type</option>
                  <option value="CASH_TRANSFER">Cash Transfer</option>
                  <option value="SUBSIDY">Subsidy</option>
                  <option value="PENSION">Pension</option>
                  <option value="SCHOLARSHIP">Scholarship</option>
                </select>

                <input
                  type="number"
                  placeholder="Benefit Amount"
                  value={formData.benefitAmount || ""}
                  onChange={(e) => setFormData({ ...formData, benefitAmount: parseFloat(e.target.value) })}
                  className="border p-2 rounded"
                />

                <input
                  type="number"
                  placeholder="Max Benefit"
                  value={formData.maxBenefit || ""}
                  onChange={(e) => setFormData({ ...formData, maxBenefit: parseFloat(e.target.value) })}
                  className="border p-2 rounded"
                />

                <input
                  placeholder="Application Link"
                  value={formData.applicationLink || ""}
                  onChange={(e) => setFormData({ ...formData, applicationLink: e.target.value })}
                  className="border p-2 rounded"
                />

              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-sm font-semibold text-slate-500 mb-3">Eligibility</h3>
              <div className="grid grid-cols-2 gap-4">

                <input
                  type="number"
                  placeholder="Min Age"
                  value={formData.minAge || ""}
                  onChange={(e) => setFormData({ ...formData, minAge: parseInt(e.target.value) })}
                  className="border p-2 rounded"
                />

                <input
                  type="number"
                  placeholder="Max Age"
                  value={formData.maxAge || ""}
                  onChange={(e) => setFormData({ ...formData, maxAge: parseInt(e.target.value) })}
                  className="border p-2 rounded"
                />

                <input
                  type="number"
                  placeholder="Max Income"
                  value={formData.maxIncome || ""}
                  onChange={(e) => setFormData({ ...formData, maxIncome: parseFloat(e.target.value) })}
                  className="border p-2 rounded"
                />

                <select
                  value={formData.allowedGender || ""}
                  onChange={(e) => setFormData({ ...formData, allowedGender: e.target.value })}
                  className="border p-2 rounded"
                >
                  <option value="">Gender</option>
                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>
                </select>

                <select
                  value={formData.allowedCaste || ""}
                  onChange={(e) => setFormData({ ...formData, allowedCaste: e.target.value })}
                  className="border p-2 rounded"
                >
                  <option value="">Caste</option>
                  <option value="GENERAL">General</option>
                  <option value="OBC">OBC</option>
                  <option value="SC">SC</option>
                  <option value="ST">ST</option>
                </select>

                <select
                  value={formData.residenceType || ""}
                  onChange={(e) => setFormData({ ...formData, residenceType: e.target.value })}
                  className="border p-2 rounded"
                >
                  <option value="">Residence</option>
                  <option value="RURAL">Rural</option>
                  <option value="URBAN">Urban</option>
                </select>

                <input
                  type="number"
                  placeholder="Landholding Limit"
                  value={formData.landholdingLimit || ""}
                  onChange={(e) => setFormData({ ...formData, landholdingLimit: parseFloat(e.target.value) })}
                  className="border p-2 rounded"
                />

              </div>

              <div className="flex gap-6 mt-4 flex-wrap">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.farmerOnly || false}
                    onChange={(e) => setFormData({ ...formData, farmerOnly: e.target.checked })}
                  />
                  Farmer Only
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.widowOnly || false}
                    onChange={(e) => setFormData({ ...formData, widowOnly: e.target.checked })}
                  />
                  Widow Only
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.disabilityRequired || false}
                    onChange={(e) => setFormData({ ...formData, disabilityRequired: e.target.checked })}
                  />
                  Disability Required
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setEditingScheme(null)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleUpdateScheme}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                Save Changes
              </button>
            </div>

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