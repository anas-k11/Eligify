"use client"
import { useEffect, useState, useMemo } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { checkProfileCompletion } from "@/services/profileService";

export default function Schemes(){

  const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

  const [schemes, setSchemes] = useState([]);
  const [user, setUser] = useState();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [benefit, setBenefit] = useState("");  
  const [stateFilter, setStateFilter] = useState("");
  const [eligibilityFilter, setEligibilityFilter] = useState(""); 
  const [sort, setSort] = useState(""); 
  const [loading, setLoading] = useState(true);
  const [isComplete, setIsComplete] = useState(false);

  const router = useRouter();

  useEffect(() => {

    const getUser = async () => {

        const token = localStorage.getItem("token");

        const res = await fetch(
            `${baseURL}/api/auth/me`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await res.json();

        if (data.success) {

            if (data.user.role !== "USER") {
                router.replace("/");
            }

        }

    };

    getUser();

  }, []);

  useEffect(() => {
      const token = localStorage.getItem("token");

      if (!token) {
          router.replace("/");
          return;
      }

      const getStatus = async () => {
          try {
              const data = await checkProfileCompletion(router);

              if (!data) {
                  setIsComplete(false);
                  return;
              }

              setIsComplete(data.complete);

          } catch (error) {
              setIsComplete(false);
              toast.error("Failed to load status.");
          } finally {
              setLoading(false);
          }
      };

      getStatus();
  }, []);

  const states = [
    "Punjab","Haryana","Delhi","Uttar Pradesh","Rajasthan","Maharashtra",
    "Gujarat","Bihar","West Bengal","Madhya Pradesh","Tamil Nadu","Kerala",
    "Karnataka","Andhra Pradesh","Telangana","Odisha","Assam","Jharkhand",
    "Chhattisgarh","Himachal Pradesh","Uttarakhand","Goa","Tripura","Meghalaya"
  ];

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

    if (benefit) {
      data = data.filter((s) => s.benefitType === benefit);
    }    

    if (stateFilter) {
      data = data.filter((s) => s.state === stateFilter);
    }

    if (sort === "high") {
      data.sort((a, b) => (b.benefitAmount || b.maxBenefit || 0) - (a.benefitAmount || a.maxBenefit || 0));
    }
    if (sort === "low") {
      data.sort((a, b) => (a.benefitAmount || a.maxBenefit || 0) - (b.benefitAmount || b.maxBenefit || 0));
    }    

    if (
      isComplete &&
      eligibilityFilter
    ) {

      data = data.filter((scheme) => {

        const eligibility =
          scheme.eligibilityResults?.[0];

        if (
          eligibilityFilter ===
          "eligible"
        ) {

          return (
            eligibility?.isEligible === true
          );
        }

        if (
          eligibilityFilter ===
          "notEligible"
        ) {

          return (
            eligibility?.isEligible === false
          );
        }

        return true;
      });
    }

    return data;
  }, [schemes, search, category, benefit, stateFilter, eligibilityFilter,sort]);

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

 const [page, setPage] = useState(1);
 const ITEMS_PER_PAGE = 10;

 const totalPages = Math.ceil(filteredSchemes.length / ITEMS_PER_PAGE);

 const paginatedSchemes = filteredSchemes.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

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
    <div className="min-h-screen bg-linear-to-br from-slate-100 via-blue-50 to-slate-100 px-4 py-10">

      <div className="max-w-6xl mx-auto">

        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-slate-800">
            Government Schemes
          </h1>
          <p className="text-sm text-slate-500">
            Find schemes based on your profile
          </p>
        </div>



    <div className="bg-white/80 backdrop-blur border rounded-2xl p-4 mb-6 shadow-sm">

      <div className="flex gap-2 overflow-x-auto pb-3 no-scrollbar">

        {[
          "AGRICULTURE",
          "EDUCATION",
          "HEALTH",
          "EMPLOYMENT",
          "HOUSING",
          "PENSION",
          "WOMEN_EMPOWERMENT",
          "SOCIAL_WELFARE",
        ].map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setCategory(category === cat ? "" : cat);
              setPage(1);
            }}
            className={`px-4 py-2 rounded-full text-xs whitespace-nowrap transition border shrink-0
            ${
              category === cat
                ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                : "bg-white border-[#dbe4ee] text-slate-600 hover:bg-slate-50"
            }`}
          >
            {cat
              .toLowerCase()
              .replaceAll("_", " ")
              .replace(/\b\w/g, (c) => c.toUpperCase())}
          </button>
        ))}

      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">

        <input
          type="text"
          placeholder="Search schemes..."
          className="h-10 px-3 rounded-lg border border-[#dbe4ee] text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="h-10 px-3 rounded-lg border border-[#dbe4ee] text-sm bg-white"
          onChange={(e) => setBenefit(e.target.value)}
        >
          <option value="">All Benefits</option>
          <option value="CASH_TRANSFER">Cash Transfer</option>
          <option value="SUBSIDY">Subsidy</option>
          <option value="LOAN_SUBSIDY">Loan Subsidy</option>
          <option value="SCHOLARSHIP">Scholarship</option>
          <option value="PENSION">Pension</option>
        </select>

        <select
          className="h-10 px-3 rounded-lg border border-[#dbe4ee] text-sm bg-white"
          onChange={(e) => setStateFilter(e.target.value)}
        >
          <option value="">All States</option>
          <option value="Pan India">Pan India</option>

          {states.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>

      {isComplete ?(
        <select
          className="h-10 px-3 rounded-lg border border-[#dbe4ee] text-sm bg-white"
          value={eligibilityFilter}
          onChange={(e) => {

            setEligibilityFilter(
              e.target.value
            );

            setPage(1);
          }}
        >
          <option value="">
            All Schemes
          </option>

          <option value="eligible">
            Eligible Schemes
          </option>

          <option value="notEligible">
            Not Eligible Schemes
          </option>

        </select>          
      ):(
        <select
          className="h-10 px-3 rounded-lg border border-[#dbe4ee] text-sm bg-white"
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort</option>
          <option value="high">Benefit: High → Low</option>
          <option value="low">Benefit: Low → High</option>
        </select>        
      )}        

      </div>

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

        {paginatedSchemes.map((scheme) => {

          const eligibility = scheme.eligibilityResults?.[0];

          return (
            <div
              key={scheme.id}
              className="bg-white rounded-xl border border-[#e2e8f0] p-4 md:p-5 flex flex-col gap-4 hover:shadow-md transition"
            >

              <div className="flex flex-wrap items-center gap-2">

                <span className="text-[11px] px-2 py-0.5 bg-blue-50 text-blue-600 rounded">
                  {scheme.category}
                </span>

                <span className="text-[11px] px-2 py-0.5 bg-slate-100 text-slate-600 rounded">
                  {scheme.state}
                </span>

                {eligibility && isComplete && (
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded font-medium
                    ${
                      eligibility.isEligible
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {eligibility.isEligible
                      ? "Eligible"
                      : "Not Eligible"}
                  </span>
                )}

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

                {scheme.allowedGender &&(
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

                <div className="flex items-center gap-4">

                  {eligibility && isComplete &&(
                    <div className="text-right">

                      <p
                        className={`text-lg font-bold
                        ${
                          eligibility.isEligible
                            ? "text-green-600"
                            : "text-red-500"
                        }`}
                      >
                        {(eligibility.eligibilityScore * 100).toFixed(0)}%
                      </p>

                      <p className="text-[11px] text-slate-500">
                        Match Score
                      </p>

                    </div>
                  )}

                  <button
                    onClick={() => router.push(`/schemes/${scheme.id}`)}
                    className="text-xs px-3 py-2 border rounded-md hover:bg-slate-50"
                  >
                    View Details
                  </button>

                </div>

              </div>

            </div>
          );
        })}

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
  );
}