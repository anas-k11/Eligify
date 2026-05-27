"use client"
import { checkProfileCompletion } from "@/services/profileService";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Schemes(){

    const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

    const [scheme, setScheme] = useState([]);
    const [user, setUser] = useState();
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
    
    const handleUnauthorized = () => {
        toast.error("Session expired.");
        localStorage.removeItem("token");
        localStorage.removeItem("loggedInUser");
        localStorage.removeItem("UserEmail");
        router.replace("/");
    };

    const { id } = useParams();

    useEffect(() => {
        fetchScheme(id);
    }, [id]);

    useEffect(()=>{
      const token = localStorage.getItem("token");
      if(!token){
        router.replace("/");
        return;
      }
        const getScheme = async () => {
        await fetchScheme(id);
        setLoading(false);
      };

      getScheme();
    },[id]);

    const fetchScheme = async (id) => {

    try{    
        const token = localStorage.getItem("token");
        
        if(!token){
          router.replace("/");
          return;
        }

        const response = await fetch(`${baseURL}/api/schemes/${id}`,{
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (response.status === 401) {
            handleUnauthorized();
        }
        
        if(data.success){
           setScheme(data.data);
           setUser(data.user);
        } else {
            toast.error(data.message || "Failed to load scheme.");
        }

    } catch (error) {
        toast.error("Request failed.");
    }
    };

    const CompactRow = ({ label, value }) => (
      <div className="border rounded-lg px-3 py-2 bg-slate-50">

        <p className="text-[11px] text-slate-500">
          {label}
        </p>

        <p className="font-medium text-slate-700 mt-0.5">
          {value}
        </p>

      </div>
    );

    const getBenefitText = (scheme) => {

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
  <div className="min-h-screen bg-[#f8fafc] px-4 py-8">

      {loading ? (

        <div className="min-h-[60vh] flex items-center justify-center">

          <p className="text-slate-500 text-sm">
            Loading...
          </p>

        </div>

      ) : (

      <div className="max-w-5xl mx-auto space-y-5">

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">

          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">

            <div className="flex-1">

              <div className="flex flex-wrap items-center gap-2 mb-3">

                <span className="px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-[11px] font-medium">
                  {scheme.category}
                </span>

                <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 text-[11px]">
                  {scheme.state || "Pan India"}
                </span>

                {scheme.eligibilityResults?.[0] && isComplete &&(
                  <span
                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium
                    ${
                      scheme.eligibilityResults[0].isEligible
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {scheme.eligibilityResults[0].isEligible
                      ? "Eligible"
                      : "Not Eligible"}
                  </span>
                )}

              </div>

              <h1 className="text-2xl font-semibold text-slate-800 leading-tight">
                {scheme.name}
              </h1>

              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {scheme.description}
              </p>

            </div>

            {scheme.eligibilityResults?.[0] && isComplete &&(
              <div className="min-w-27.5 border rounded-xl p-4 bg-slate-50 text-center">

                <p
                  className={`text-3xl font-bold
                  ${
                    scheme.eligibilityResults[0].isEligible
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                   {(scheme.eligibilityResults[0].eligibilityScore * 100).toFixed(0)}%
                </p>

                <p className="text-[11px] text-slate-500 mt-1">
                  Match Score
                </p>

              </div>
            )}

          </div>

        </div>

        <div className="grid md:grid-cols-2 gap-5">

          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">

            <div className="flex items-center justify-between mb-4">

              <h2 className="text-sm font-semibold text-slate-800">
                Benefits
              </h2>

              <div>

              <span className="text-[11px] px-2 py-1 rounded bg-green-100 text-green-700">
                {scheme.benefitType?.replaceAll("_", " ")}
              </span>

              <span className="text-[11px] ml-1 px-2 py-1 rounded bg-green-100 text-green-700">
                {getBenefitText(scheme)}
              </span>

              </div>

            </div>

            <div className="space-y-3">

              {scheme.benefitAmount && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">
                    Benefit Amount
                  </span>

                  <span className="font-semibold text-slate-800">
                    ₹ {scheme.benefitAmount}
                  </span>
                </div>
              )}

              {scheme.maxBenefit && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">
                    Maximum Benefit
                  </span>

                  <span className="font-semibold text-slate-800">
                    ₹ {scheme.maxBenefit}
                  </span>
                </div>
              )}

            </div>

          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">

            <h2 className="text-sm font-semibold text-slate-800 mb-4">
              Applicable Region
            </h2>

            <div className="space-y-3">

              <div className="flex items-center justify-between text-sm">

                <span className="text-slate-500">
                  State
                </span>

                <span className="font-medium text-slate-700">
                 📍 {scheme.state || "Pan India"}
                </span>

              </div>

              {scheme.district && (
                <div className="flex items-center justify-between text-sm">

                  <span className="text-slate-500">
                    District
                  </span>

                  <span className="font-medium text-slate-700">
                    {scheme.district}
                  </span>

                </div>
              )}

            </div>

          </div>

        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">

          <h2 className="text-sm font-semibold text-slate-800 mb-4">
            Eligibility Requirements
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">

            {scheme.minAge && (
              <CompactRow
                label="Minimum Age"
                value={`${scheme.minAge} Years`}
              />
            )}

            {scheme.maxAge && (
              <CompactRow
                label="Maximum Age"
                value={`${scheme.maxAge} Years`}
              />
            )}

            {scheme.maxIncome && (
              <CompactRow
                label="Income Limit"
                value={`₹ ${scheme.maxIncome}`}
              />
            )}

            {scheme.allowedGender && (
              <CompactRow
                label="Gender"
                value={scheme.allowedGender}
              />
            )}

            {scheme.allowedCaste && (
              <CompactRow
                label="Caste"
                value={scheme.allowedCaste}
              />
            )}

            {scheme.educationRequired && (
              <CompactRow
                label="Education"
                value={scheme.educationRequired}
              />
            )}

            {scheme.residenceType && (
              <CompactRow
                label="Residence"
                value={scheme.residenceType}
              />
            )}

            {scheme.landholdingLimit && (
              <CompactRow
                label="Landholding"
                value={`${scheme.landholdingLimit} Acres`}
              />
            )}

            {scheme.farmerOnly && (
              <CompactRow
                label="Farmer Only"
                value="Yes"
              />
            )}

            {scheme.widowOnly && (
              <CompactRow
                label="Widow Only"
                value="Yes"
              />
            )}

            {scheme.disabilityRequired && (
              <CompactRow
                label="Disability Required"
                value="Yes"
              />
            )}

          </div>

        </div>

        {scheme.documents?.length > 0 && (
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">

            <h2 className="text-sm font-semibold text-slate-800 mb-4">
              Required Documents
            </h2>

            <div className="flex flex-wrap gap-2">

              {scheme.documents?.map((doc, index) => (
                <div
                  key={index}
                  className="px-3 py-2 rounded-lg bg-slate-100 text-sm text-slate-700"
                >
                  {doc}
                </div>
              ))}

            </div>

          </div>
        )}

        {scheme.eligibilityResults?.[0]?.reason && isComplete &&(
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">

            <div className="flex items-center justify-between mb-3">

              <h2 className="text-sm font-semibold text-slate-800">
                Eligibility Result
              </h2>

              <span
                className={`text-[11px] px-2 py-1 rounded-md font-medium
                ${
                  scheme.eligibilityResults[0].isEligible
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {scheme.eligibilityResults[0].isEligible
                  ? "Eligible"
                  : "Not Eligible"}
              </span>

            </div>

            <div className="rounded-lg bg-slate-50 border px-4 py-3">

              <p className="text-sm text-slate-600 leading-relaxed">
                {scheme.eligibilityResults[0].reason}
              </p>

            </div>

          </div>
        )}

        {scheme.applicationLink && (
          <a
            href={scheme.applicationLink}
            target="_blank"
            className="block"
          >
            <button className="w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition">
              Apply on Official Website
            </button>
          </a>
        )}

      </div>

    )}

  </div>
);
}   
