"use client"
import { useEffect, useState, useMemo } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function Schemes(){

const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

const [schemes, setSchemes] = useState([]);
const [user, setUser] = useState();

const [search, setSearch] = useState("");
const [category, setCategory] = useState("");
const [stateFilter, setStateFilter] = useState("");
const [sort, setSort] = useState("");
const [loading, setLoading] = useState(true);


const router = useRouter();

const handleUnauthorized = () => {
    toast.error("Session expired.");
    localStorage.removeItem("token");
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("UserEmail");
    router.replace("/");
};

useEffect(()=>{
  const token = localStorage.getItem("token");
  if(!token){
    router.replace("/");
    return;
  }
    const getSchemes = async () => {
    await fetchSchemes();
    setLoading(false);
  };

  getSchemes();
},[]);


  const checkEligibility = (scheme) => {
    if (scheme.farmerOnly && !user?.isFarmer) return "not";
    if (scheme.maxIncome && user?.income > scheme.maxIncome) return "not";
    if (scheme.allowedGender && user?.gender !== scheme.allowedGender) return "not";
    return "yes";
  };

  //  Filter + Search + Sort
  const filteredSchemes = useMemo(() => {
    let data = [...schemes];

    // search
    if (search) {
      data = data.filter((s) =>
        s.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // category
    if (category) {
      data = data.filter((s) => s.category === category);
    }

    // state
    if (stateFilter) {
      data = data.filter((s) => s.state === stateFilter);
    }

    // sort
    if (sort === "high") {
      data.sort((a, b) => (b.benefitAmount || b.maxBenefit || 0) - (a.benefitAmount || a.maxBenefit || 0));
    }
    if (sort === "low") {
      data.sort((a, b) => (a.benefitAmount || a.maxBenefit || 0) - (b.benefitAmount || b.maxBenefit || 0));
    }

    return data;
  }, [schemes, search, category, stateFilter, sort]);

const fetchSchemes = async () => {
    try {
        const token = localStorage.getItem("token");

        if(!token){
          router.replace("/login");
          return;
        }

        const response = await fetch(`${baseURL}/api/schemes`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            }
        });

        if (response.status === 401) {
            handleUnauthorized();
        }

        const data = await response.json();

        if (data.success) {
            setSchemes(data.schemes || []);
            setUser(data.user);
        } else {
            toast.error(data.message || "Failed to load schemes.");
        }

    } catch (error) {
        toast.error("Request failed.");
    }
};

 return (
    <div className="min-h-screen bg-linear-to-br from-slate-100 via-blue-50 to-slate-100 px-4 py-10">

      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-slate-800">
            Government Schemes
          </h1>
          <p className="text-sm text-slate-500">
            Find schemes based on your profile
          </p>
        </div>

        {/* SEARCH + FILTERS */}
        <div className="bg-white/80 backdrop-blur border rounded-xl p-4 mb-6 grid md:grid-cols-4 gap-3">

          <input
            type="text"
            placeholder="Search schemes..."
            className="h-9 px-3 rounded-md border text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="h-9 px-2 rounded-md border text-sm"
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            <option value="AGRICULTURE">Agriculture</option>
            <option value="EDUCATION">Education</option>
            <option value="HEALTH">Health</option>
            <option value="EMPLOYMENT">Employment</option>
            <option value="HOUSING">Housing</option>
            <option value="PENSION">Pension</option>
            <option value="WOMEN_EMPOWERMENT">Women-Empowerment</option>
            <option value="SOCIAL_WELFARE">Social-Welfare</option>
          </select>

          <select
            className="h-9 px-2 rounded-md border text-sm"
            onChange={(e) => setStateFilter(e.target.value)}
          >
            <option value="">All States</option>
            <option value="Punjab">Punjab</option>
          </select>

          <select
            className="h-9 px-2 rounded-md border text-sm"
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="">Sort</option>
            <option value="high">Benefit: High → Low</option>
            <option value="low">Benefit: Low → High</option>
          </select>

        </div>

        {/* GRID */}
       {loading ? (
        <div className="text-center text-slate-500 mt-20">
          Loading..
        </div>
      ) : filteredSchemes.length === 0 ? (
        <div className="text-center text-slate-500 mt-20">
          No schemes found
        </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredSchemes.map((scheme) => {
              const eligibility = checkEligibility(scheme);

              return (
                <div
                  key={scheme.id}
                  className="group bg-white/80 backdrop-blur border rounded-2xl p-5 shadow-sm hover:shadow-lg transition flex flex-col justify-between"
                >

                  <div>

                    {/* Title */}
                    <div className="flex justify-between items-start mb-3">
                      <h2 className="text-sm font-semibold text-slate-800">
                        {scheme.name}
                      </h2>

                      <span className="text-[10px] px-2 py-1 bg-blue-100 text-blue-700 rounded">
                        {scheme.category}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-slate-600 mb-3 line-clamp-3">
                      {scheme.description}
                    </p>

                    {/* Benefit */}
                    <div className="bg-green-50 border rounded-md px-3 py-2 mb-3">
                      <p className="text-sm font-semibold text-green-700">
                        ₹ {scheme.benefitAmount || scheme.maxBenefit || "Benefit Available"}
                      </p>
                      <p className="text-xs text-green-600">
                        {scheme.benefitType}
                      </p>
                    </div>

                    {/* Eligibility Badge */}
                    <div className="mb-3">
                      {eligibility === "yes" && (
                        <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded">
                          Eligible
                        </span>
                      )}
                      {eligibility === "not" && (
                        <span className="text-xs px-2 py-1 bg-red-100 text-red-600 rounded">
                          Not Eligible
                        </span>
                      )}
                    </div>

                  </div>

                  <button className="mt-2 h-9 border border-blue-600 text-blue-600 rounded-md text-sm hover:bg-blue-600 hover:text-white transition"
                   onClick={ ()=> router.push(`/schemes/${scheme.id}`)}
                  >
                    View Details
                  </button>

                </div>
              );
            })}

          </div>
        )}

      </div>
    </div>
  );
}