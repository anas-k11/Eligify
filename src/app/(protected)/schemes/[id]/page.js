"use client"
import { useParams, useRouter } from "next/navigation";
import {  useEffect, useState } from "react";
import { toast } from "sonner";

export default function Schemes(){

    const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

    const [scheme, setScheme] = useState([]);
    const [user, setUser] = useState();
    const [loading, setLoading] = useState(true);

    const router = useRouter();
    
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


  return (
    <div className="min-h-screen bg-linear-to-br from-slate-100 via-blue-50 to-slate-100 px-4 py-10">

      {loading ? (
        <div className="text-center text-slate-500 mt-20">
          Loading..
        </div>
      ) : (

      <div className="max-w-4xl mx-auto space-y-6">

        {/* HEADER */}
        <div className="bg-white/80 backdrop-blur border rounded-2xl p-6 shadow-sm">

          <div className="flex justify-between items-start mb-3">
            <h1 className="text-xl font-semibold text-slate-800">
              {scheme.name}
            </h1>

            <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-md">
              {scheme.category}
            </span>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            {scheme.description}
          </p>
        </div>

        {/* BENEFITS */}
        <div className="bg-white/80 backdrop-blur border rounded-2xl p-6 shadow-sm">

          <h2 className="text-sm font-semibold text-slate-800 mb-4">
            Benefits
          </h2>

          <div className="bg-green-50 border border-green-100 rounded-lg px-4 py-3">

            {scheme.benefitAmount && (
              <p className="text-lg font-semibold text-green-700">
                ₹ {scheme.benefitAmount}
              </p>
            )}

            {scheme.maxBenefit && (
              <p className="text-sm text-green-700">
                Up to ₹ {scheme.maxBenefit}
              </p>
            )}

            <p className="text-xs text-green-600 mt-1">
              {scheme.benefitType?.replaceAll("_", " ")}
            </p>

          </div>
        </div>

        {/* ELIGIBILITY REQUIREMENTS */}
        <div className="bg-white/80 backdrop-blur border rounded-2xl p-6 shadow-sm">

          <h2 className="text-sm font-semibold text-slate-800 mb-4">
            Eligibility Requirements
          </h2>

          <div className="grid sm:grid-cols-2 gap-3 text-sm text-slate-600">

            {scheme.minAge && <p>• Minimum Age: {scheme.minAge}</p>}
            {scheme.maxAge && <p>• Maximum Age: {scheme.maxAge}</p>}
            {scheme.maxIncome && <p>• Income ≤ ₹ {scheme.maxIncome}</p>}
            {scheme.allowedGender && <p>• Gender: {scheme.allowedGender}</p>}
            {scheme.allowedCaste && <p>• Caste: {scheme.allowedCaste}</p>}
            {scheme.residenceType && <p>• Residence: {scheme.residenceType}</p>}
            {scheme.educationRequired && <p>• Education: {scheme.educationRequired}</p>}
            {scheme.farmerOnly && <p>• Only for Farmers</p>}
            {scheme.widowOnly && <p>• Only for Widows</p>}
            {scheme.disabilityRequired && <p>• Disability Required</p>}
            {scheme.landholdingLimit && (
              <p>• Landholding ≤ {scheme.landholdingLimit} acres</p>
            )}

          </div>

        </div>

        {/* LOCATION */}
        {(scheme.state || scheme.district) && (
          <div className="bg-white/80 backdrop-blur border rounded-2xl p-6 shadow-sm">

            <h2 className="text-sm font-semibold text-slate-800 mb-3">
              Applicable Location
            </h2>

            <p className="text-sm text-slate-600">
              📍 {scheme.district ? scheme.district + ", " : ""}
              {scheme.state || "All India"}
            </p>

          </div>
        )}

        {/* DOCUMENTS */}
        {scheme.documents?.length > 0 && (
          <div className="bg-white/80 backdrop-blur border rounded-2xl p-6 shadow-sm">

            <h2 className="text-sm font-semibold text-slate-800 mb-3">
              Required Documents
            </h2>

            <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1">
              {scheme.documents.map((doc, index) => (
                <li key={index}>{doc}</li>
              ))}
            </ul>

          </div>
        )}

        {/* APPLY BUTTON */}
        {scheme.applicationLink && (
          <a href={scheme.applicationLink} target="_blank">
            <button className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium">
              View / Apply on Official Website
            </button>
          </a>
        )}

      </div>
      )}
    </div>
  );
}   
