"use client";

import { useState, useEffect } from "react";
import { Search, Pencil, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { fetchUsers } from "@/services/fetchUsers";
import { fetchDocuments } from "@/services/fetchDocuments";
import SchemeForm from "@/components/form/schemeForm";
import DocumentForm from "@/components/form/docForm";

export default function Dashboard() {

  const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

  const [view, setView] = useState("overview");
  const [search, setSearch] = useState("");
  const [docSearch, setDocSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const [users, setUsers] = useState([]);

  const [schemes, setSchemes] = useState([]);

  const [documents, setDocuments] = useState([]);

  const [results] = useState([]);

  const [editingScheme, setEditingScheme] = useState(null);

  const [formData, setFormData] = useState({});
  const [docData, setDocData] = useState({});

  const [expandedUser, setExpandedUser] = useState(null);

  const [creating, setCreating] = useState(false);
  const [creatingDocument, setCreatingDocument] = useState(false);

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
              const data = await fetchSchemes();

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

  const fetchSchemes = async () => {
    const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

    try {
        const token = localStorage.getItem("token");

        if (!token) {
            router.replace("/login");
            return [];
        }

        const response = await fetch(`${baseURL}/api/admin/schemes`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            }
        });

        if (response.status === 401) {
            localStorage.removeItem("token");
            localStorage.removeItem("loggedInUser");
            localStorage.removeItem("UserEmail");
            router.push("/");
            return [];
        }

        const data = await response.json();

        if (data.success) {
            return data.schemes || [];
        }

        toast.error(data.message || "Failed to load schemes.");
        return [];

    } catch (error) {
        toast.error("Request failed.");
        return [];
    }
};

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

  const handleUpdateScheme = async (formData) => {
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

   const handleDelScheme = async (id) => {
    try {

      const token = localStorage.getItem("token");

      if (!token) {
        router.replace("/login");
        return;
      }

      const res = await fetch(`${baseURL}/api/admin/schemes/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await res.json();

      if (data.success) {

        toast.success("Scheme deleted successfully");

        setSchemes(prev =>
          prev.filter(s => s.id !== id)
        );

      } else {
        toast.error(data.message || "Failed to delete scheme");
      }

    } catch (error) {

      toast.error("Delete request failed");

    }
  };

  const handleCreateScheme = async (formData) => {
  try {

    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/login");
      return;
    }

    const res = await fetch(`${baseURL}/api/admin/schemes`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(formData)
    });

    const data = await res.json();

    if (data.success) {

      toast.success("Scheme created successfully");

      setSchemes(prev => [data.scheme, ...prev]);

      setCreating(false);

    } else {

      toast.error(data.message || "Failed to create scheme");

    }

  } catch (error) {

    console.log(error);

    toast.error("Create request failed");

  }
};

  const handleCreateDocument = async (docData) => {
  try {

    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/login");
      return;
    }

    const res = await fetch(`${baseURL}/api/admin/documents`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(docData)
    });

    const data = await res.json();

    if (data.success) {

      toast.success("Document created successfully");

      setDocuments(prev => [data.document, ...prev]);

      setCreatingDocument(false);

    } else {

      toast.error(data.message || "Failed to create document");

    }

  } catch (error) {

    console.log(error);

    toast.error("Create request failed");

  }
};

  const handleDelDoc = async (id) => {
  try {

    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/login");
      return;
    }

    const res = await fetch(`${baseURL}/api/admin/documents/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await res.json();

    if (data.success) {

      toast.success("Document deleted successfully");

      setDocuments(prev =>
        prev.filter(s => s.id !== id)
      );

    } else {
      toast.error(data.message || "Failed to delete doc");
    }

  } catch (error) {

    toast.error("Delete request failed");

  }
};

const handleDeleteUser = async (id) => {
  try {
        
    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/login");
      return;
    }

    const response = await fetch(`${baseURL}/api/admin/users/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await response.json();

    if (data.success) {

      toast.success("User deleted successfully");

      setUsers((prev) =>
        prev.filter((u) => u.id !== id)
      );
    }

  } catch (err) {
    console.error(err);
  }
};

return (
  <div className="min-h-screen bg-[#f4f8fc]">

    <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-200">

      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">

        <div>
          <h1 className="text-2xl font-semibold text-[#183b5b]">
            Admin Dashboard
          </h1>

          <p className="text-sm text-slate-500 mt-1">
            Manage schemes, users and analytics
          </p>
        </div>

      <div className="flex items-center justify-between gap-4">

        <div className="flex gap-2 overflow-x-auto no-scrollbar">

          {[
            "overview",
            "schemes",
            "users",
            "documents",
            "analytics",
          ].map((item) => (
            <button
              key={item}
              onClick={() => setView(item)}
              className={`px-4 py-2 rounded-xl text-sm whitespace-nowrap transition
              ${
                view === item
                  ? "bg-[#163b5b] text-white shadow-sm"
                  : "bg-white border text-slate-600 hover:bg-slate-50"
              }`}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}

        </div>

      <button
          onClick={() => {
            localStorage.removeItem("token");
            router.replace("/");
          }}
          className="group relative overflow-hidden px-4 py-2 rounded-xl bg-[#163b5b] text-white text-sm font-medium shadow-sm hover:shadow-md transition"
        >

          <div className="absolute inset-0 bg-linear-to-r from-red-500 to-orange-400 opacity-0 group-hover:opacity-100 transition duration-300"></div>

          <span className="relative flex items-center gap-2">

            <span className="text-base leading-none">
              ↗
            </span>

            Logout

          </span>

        </button>

      </div>

      </div>

    </div>

    <div className="max-w-7xl mx-auto p-6 space-y-6">

      {view === "overview" && (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">

            {[
              {
                title: "Total Users",
                value: users.length,
                color: "bg-blue-50 text-blue-600",
              },
              {
                title: "Verified Users",
                value: verifiedUsers,
                color: "bg-green-50 text-green-600",
              },
              {
                title: "Total Schemes",
                value: schemes.length,
                color: "bg-violet-50 text-violet-600",
              },
              {
                title: "Active Schemes",
                value: activeSchemes,
                color: "bg-orange-50 text-orange-600",
              },
            ].map((card, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition"
              >

                <div className={`w-fit px-3 py-1 rounded-full text-xs font-medium mb-4 ${card.color}`}>
                  {card.title}
                </div>

                <p className="text-3xl font-semibold text-[#183b5b]">
                  {card.value}
                </p>

              </div>
            ))}

          </div>

          <div className="grid lg:grid-cols-3 gap-6">

            <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">

              <div className="flex justify-between items-center mb-6">

                <div>
                  <h2 className="text-lg font-semibold text-[#183b5b]">
                    Platform Insights
                  </h2>

                  <p className="text-sm text-slate-500 mt-1">
                    Overall system statistics
                  </p>
                </div>

              </div>

              <div className="grid sm:grid-cols-2 gap-4">

                <div className="rounded-2xl bg-[#f8fafc] p-5">
                  <p className="text-xs text-slate-500">
                    Completed Profiles
                  </p>

                  <p className="text-2xl font-semibold text-[#183b5b] mt-2">
                    {completedProfiles}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#f8fafc] p-5">
                  <p className="text-xs text-slate-500">
                    Documents Uploaded
                  </p>

                  <p className="text-2xl font-semibold text-[#183b5b] mt-2">
                    {documents.length}
                  </p>
                </div>

              </div>

            </div>

            <div className="bg-[#163b5b] rounded-3xl p-6 text-white shadow-sm">

              <p className="text-sm text-white/70 mb-2">
                ML Eligibility
              </p>

              <h2 className="text-4xl font-semibold mb-3">
                {eligibleCount}
              </h2>

              <p className="text-sm text-white/80 leading-relaxed">
                users are predicted eligible for at least one government scheme.
              </p>

            </div>

          </div>
        </>
      )}

      {view === "schemes" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">

          <div className="flex flex-col md:flex-row md:justify-between gap-3 mb-6">

            <div className="relative w-full md:w-80">

              <Search
                size={15}
                className="absolute left-3 top-3 text-slate-400"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search schemes..."
                className="w-full h-11 border rounded-xl pl-9 pr-4 text-sm outline-none"
              />

            </div>

            <button 
             className="bg-[#163b5b] text-white px-5 py-2 rounded-xl text-sm"
             onClick={() => setCreating(true)}
            >
              Add Scheme
            </button>

          </div>

          <div className="space-y-3">

            {schemes
              .filter((s) =>
                s.name.toLowerCase().includes(search.toLowerCase())
              )
              .map((s) => (
                <div
                  key={s.id}
                  className="flex flex-col md:flex-row md:items-center justify-between gap-4 border rounded-2xl p-4 hover:bg-slate-50 transition"
                >

                  <div>

                    <h3 className="font-medium text-[#183b5b]">
                      {s.name}
                    </h3>

                    <p className="text-xs text-slate-500 mt-1">
                      {s.category} • {s.benefitType}
                    </p>

                  </div>

                  <div className="flex items-center gap-4">

                    <span
                      className={`text-xs px-3 py-1 rounded-full
                      ${
                        s.isActive
                          ? "bg-green-50 text-green-600"
                          : "bg-red-50 text-red-500"
                      }`}
                    >
                      {s.isActive ? "Active" : "Inactive"}
                    </span>

                    <div className="flex gap-3">

                      <Pencil
                        size={15}
                        className="text-slate-500 cursor-pointer"
                        onClick={() => {
                          setEditingScheme(s);
                          setFormData(s);
                        }}
                      />

                      <Trash2
                        size={15}
                        className="text-red-500 cursor-pointer"
                        onClick={() => handleDelScheme(s.id)}
                      />

                    </div>

                  </div>

                </div>
              ))}

          </div>

        </div>
      )}

      {creating && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <SchemeForm
            onCancel={() => setCreating(false)}
            onSubmit={handleCreateScheme}
          />

        </div>
      )}

     {view === "users" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">

          <div className="flex items-center justify-between mb-6">

            <div>
              <h2 className="text-lg font-semibold text-[#183b5b]">
                Users
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Manage registered platform users
              </p>
            </div>

            <div className="text-sm text-slate-500">
              Total Users : {users.length}
            </div>

          </div>

          <div className="space-y-4">

            {users.map((u) => {
              const expanded = expandedUser === u.id;

              return (
                <div
                  key={u.id}
                  className="border border-slate-200 rounded-3xl overflow-hidden bg-white transition hover:shadow-md"
                >

                  <div className="w-full p-5 text-left">

                    <div className="flex  lg:flex-row lg:items-center justify-between gap-4">

                      <div className="flex items-start gap-4">

                        <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-semibold text-lg">
                          {u.name?.charAt(0) || "U"}
                        </div>

                        <div>

                          <div className="flex items-center gap-2 flex-wrap">

                            <p className="font-medium text-[#183b5b]">
                              {u.name || "Unnamed User"}
                            </p>

                            <span
                              className={`text-[11px] px-2 py-1 rounded-full
                              ${
                                u.isVerified
                                  ? "bg-green-50 text-green-600"
                                  : "bg-red-50 text-red-500"
                              }`}
                            >
                              {u.isVerified
                                ? "Verified"
                                : "Unverified"}
                            </span>

                          </div>

                          <p className="text-sm text-slate-500 mt-1">
                            {u.email}
                          </p>

                          <div className="flex items-center gap-2 mt-2 flex-wrap">

                            <span className="text-[11px] px-2 py-1 rounded-full bg-slate-100 text-slate-600">
                              {u.role}
                            </span>

                            <span
                              className={`text-[11px] px-2 py-1 rounded-full
                              ${
                                u.profileCompleted
                                  ? "bg-green-50 text-green-600"
                                  : "bg-orange-50 text-orange-600"
                              }`}
                            >
                              {u.profileCompleted
                                ? "Profile Complete"
                                : "Incomplete"}
                            </span>

                          </div>

                        </div>

                      </div>

                      <div className="flex items-center gap-4">

                        <Trash2
                          size={15}
                          className="text-red-500 cursor-pointer"
                          onClick={() => handleDeleteUser(u.id)}
                        />

                        <button
                          className={`transition-transform duration-300 text-slate-400
                          ${
                            expanded ? "rotate-180" : ""
                          }`}
                          onClick={() =>
                            setExpandedUser(expanded ? null : u.id)
                          }
                        >
                          ▼
                        </button>

                      </div>

                    </div>

                  </div>

                  <div
                    className={`grid transition-all duration-300
                    ${
                      expanded
                        ? "grid-rows-[1fr]"
                        : "grid-rows-[0fr]"
                    }`}
                  >

                    <div className="overflow-hidden">

                      <div className="border-t border-slate-200 px-5 py-5 bg-slate-50/50">

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">

                          <div className="bg-white rounded-2xl border border-slate-200 p-4">
                            <p className="text-xs text-slate-500 mb-1">
                              User ID
                            </p>

                            <p className="text-sm font-medium break-all text-[#183b5b]">
                              {u.id}
                            </p>
                          </div>

                          <div className="bg-white rounded-2xl border border-slate-200 p-4">
                            <p className="text-xs text-slate-500 mb-1">
                              Account Role
                            </p>

                            <p className="text-sm font-medium text-[#183b5b]">
                              {u.role}
                            </p>
                          </div>

                          <div className="bg-white rounded-2xl border border-slate-200 p-4">
                            <p className="text-xs text-slate-500 mb-1">
                              Verification
                            </p>

                            <p className="text-sm font-medium text-[#183b5b]">
                              {u.isVerified
                                ? "Verified"
                                : "Not Verified"}
                            </p>
                          </div>

                          <div className="bg-white rounded-2xl border border-slate-200 p-4">
                            <p className="text-xs text-slate-500 mb-1">
                              Profile Status
                            </p>

                            <p className="text-sm font-medium text-[#183b5b]">
                              {u.profileCompleted
                                ? "Completed"
                                : "Incomplete"}
                            </p>
                          </div>

                          <div className="bg-white rounded-2xl border border-slate-200 p-4">
                            <p className="text-xs text-slate-500 mb-1">
                              Joined
                            </p>

                            <p className="text-sm font-medium text-[#183b5b]">
                              {new Date(
                                u.createdAt
                              ).toLocaleDateString()}
                            </p>
                          </div>

                          <div className="bg-white rounded-2xl border border-slate-200 p-4">
                            <p className="text-xs text-slate-500 mb-1">
                              Email
                            </p>

                            <p className="text-sm font-medium break-all text-[#183b5b]">
                              {u.email}
                            </p>
                          </div>

                        </div>

                      </div>

                    </div>

                  </div>

                </div>
              );
            })}

          </div>

        </div>
      )}
      {view === "documents" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">

          <div className="flex flex-col md:flex-row md:justify-between gap-3 mb-6">

            <div className="relative w-full md:w-80">

              <Search
                size={15}
                className="absolute left-3 top-3 text-slate-400"
              />

              <input
                value={docSearch}
                onChange={(e) => setDocSearch(e.target.value)}
                placeholder="Search documents..."
                className="w-full h-11 border rounded-xl pl-9 pr-4 text-sm outline-none"
              />

            </div>

            <button 
             className="bg-[#163b5b] text-white px-5 py-2 rounded-xl text-sm"
             onClick={() => setCreatingDocument(true)}
            >
              Add Document
            </button>

          </div>

          <div className="space-y-3">

            {documents
                .filter((s) =>
                s.name.toLowerCase().includes(docSearch.toLowerCase())
              )
            .map((d) => (
              <div
                key={d.id}
                className="flex justify-between items-center border rounded-2xl p-4"
              >

                <p className="text-sm font-medium text-[#183b5b]">
                  {d.name}
                </p>

                <Trash2
                  size={15}
                  className="text-red-500 cursor-pointer"
                  onClick={() => handleDelDoc(d.id)}
                />

              </div>
            ))}

          </div>

        </div>
      )}

      {creatingDocument && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">

          <DocumentForm
            onCancel={() => setCreatingDocument(false)}
            onSubmit={handleCreateDocument}
          />

        </div>
      )}

      {view === "analytics" && (
        <div className="grid md:grid-cols-3 gap-5">

          <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm">
            <p className="text-xs text-slate-500 mb-2">
              Avg Eligibility
            </p>

            <p className="text-3xl font-semibold text-[#183b5b]">
              {Math.round(
                results.reduce((a, b) => a + b.eligibilityScore, 0) /
                  results.length *
                  100
              )}%
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm">
            <p className="text-xs text-slate-500 mb-2">
              ML Confidence
            </p>

            <p className="text-3xl font-semibold text-[#183b5b]">
              {Math.round(
                results.reduce((a, b) => a + b.mlProbability, 0) /
                  results.length *
                  100
              )}%
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm">
            <p className="text-xs text-slate-500 mb-2">
              Eligible Users
            </p>

            <p className="text-3xl font-semibold text-[#183b5b]">
              {eligibleCount}
            </p>
          </div>

        </div>
      )}

      {editingScheme && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">

          <SchemeForm
            initialData={editingScheme}
            onCancel={() => setEditingScheme(null)}
            onSubmit={handleUpdateScheme}
          />

        </div>
      )}

    </div>

  </div>
);
}