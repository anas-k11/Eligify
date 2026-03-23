"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchSchemes } from "@/services/schemeService";
import { checkProfileCompletion } from "@/services/profileService";

export default function Dashboard() {

  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isComplete, setIsComplete] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
  if (!schemes.length) return;

  const interval = setInterval(() => {
    setCurrentIndex((prev) =>
      (prev + 3) % schemes.length
    );
  }, 2500); 

    return () => clearInterval(interval);
  }, [schemes]);

  const visibleSchemes = schemes.slice(
    currentIndex,
    currentIndex + 3
  );

  // loop edge case
  if (visibleSchemes.length < 3) {
    visibleSchemes.push(
      ...schemes.slice(0, 3 - visibleSchemes.length)
    );
  }

  const router = useRouter();

  useEffect(() => {
      const token = localStorage.getItem("token");

      if (!token) {
          router.replace("/login");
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
          router.replace("/login");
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

 return (
  <div className="min-h-screen flex bg-linear-to-br from-slate-100 via-blue-50 to-slate-100">

    <div className="flex-1 p-6 max-w-6xl mx-auto">

      {/* WELCOME */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-800">
          Welcome back 👋
        </h1>
        <p className="text-sm text-slate-500">
          Here’s an overview of your schemes and profile
        </p>
      </div>

      {/* HIGHLIGHT CARD */}
      <div className="bg-blue-600 text-white rounded-xl p-5 mb-6 shadow-sm">
        <h2 className="text-lg font-semibold">
          You may be eligible for 12 schemes
        </h2>
        <p className="text-sm text-blue-100 mt-1">
          Complete your profile to get more accurate recommendations
        </p>
      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">

        <div className="bg-white border rounded-xl p-4 shadow-sm">
          <p className="text-xs text-slate-500">Eligible Schemes</p>
          <h2 className="text-2xl font-semibold text-blue-600 mt-1">
            12
          </h2>
        </div>

        <div className="bg-white border rounded-xl p-4 shadow-sm">
          <p className="text-xs text-slate-500">Total Schemes</p>
          <h2 className="text-2xl font-semibold text-slate-800 mt-1">
            {schemes.length}
          </h2>
        </div>

        <div className="bg-white border rounded-xl p-4 shadow-sm">
          <p className="text-xs text-slate-500">Profile Status</p>
          <h2 className="text-2xl font-semibold text-yellow-600 mt-1">
            {isComplete? "Complete" : "Incomplete"}
          </h2>
        </div>

      </div>

      {!isComplete ? (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6 flex justify-between items-center">
              <div>
                  <p className="text-sm font-medium text-yellow-800">
                      Complete your profile
                  </p>
                  <p className="text-xs text-yellow-700">
                      Add missing details to unlock more schemes
                  </p>
              </div>

              <button
                  onClick={() => router.push("/profile")}
                  className="px-3 py-1 text-xs bg-yellow-600 text-white rounded-md hover:bg-yellow-700"
              >
                  Complete
              </button>
          </div>
      ) : (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6 flex justify-between items-center">
              <div>
                  <p className="text-sm font-medium text-green-800">
                      Profile complete
                  </p>
                  <p className="text-xs text-green-700">
                      You’re eligible to explore schemes
                  </p>
              </div>

              <button
                  onClick={() => router.push("/schemes")}
                  className="px-3 py-1 text-xs bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                  View Schemes
              </button>
          </div>
      )}

      {/* QUICK ACTIONS */}
      <div className="bg-white border rounded-xl p-5 shadow-sm mb-6">

        <h3 className="text-sm font-semibold text-slate-700 mb-4">
          Quick Actions
        </h3>

        <div className="flex flex-wrap gap-3">

          <button
            onClick={() => router.push("/schemes")}
            className="px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700"
          >
            View Schemes
          </button>

          <button
            onClick={() => router.push("/profile")}
            className="px-4 py-2 border text-sm rounded-md hover:bg-slate-100"
          >
            {isComplete? "View Profile" : "Complete Profile"}
          </button>

        </div>

      </div>

      {/* SCHEMES FEED */}
      <div>

        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-semibold text-slate-700">
            Recommended Schemes
          </h3>

          <button
            onClick={() => router.push("/schemes")}
            className="text-xs text-blue-600 hover:underline"
          >
            View All
          </button>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white border rounded-xl p-4 animate-pulse">
                <div className="h-4 bg-slate-200 mb-2"></div>
                <div className="h-3 bg-slate-200"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-4 transition-all duration-500">

            {visibleSchemes.map((scheme) => (
              <div
                key={scheme.id}
                className="bg-white border rounded-xl p-4 shadow-sm hover:shadow-md transition"
              >
                <h4 className="text-sm font-semibold text-slate-800 mb-2">
                  {scheme.name}
                </h4>

                <p className="text-xs text-slate-600 mb-2 line-clamp-2">
                  {scheme.description}
                </p>

                <p className="text-sm text-green-700 font-medium">
                  ₹ {scheme.benefitAmount || "Benefit"}
                </p>

                <button
                  onClick={() => router.push(`/schemes/${scheme.id}`)}
                  className="mt-2 text-xs text-blue-600 hover:underline"
                >
                  View Details
                </button>
              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  </div>
);
}