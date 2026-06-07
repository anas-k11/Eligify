"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchSchemes } from "@/services/schemeService";
import { checkProfileCompletion } from "@/services/profileService";

import { Brain } from "lucide-react";

export default function Dashboard() {

  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isComplete, setIsComplete] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [isMatching, setIsMatching] = useState(false);

  const [matchingProgress, setMatchingProgress] = useState(0);

  const [liveResults, setLiveResults] = useState([]);

  const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

  useEffect(() => {

    const shouldStart =
      localStorage.getItem(
        "startEligibilityMatching"
      );

    if (
      shouldStart === "true" &&
      isComplete &&
      schemes.length > 0
    ) {

      startEligibilityMatching();

      localStorage.removeItem(
        "startEligibilityMatching"
      );
    }
 
  }, [isComplete, schemes.length]);

  const startEligibilityMatching =
   async () => {

    try {

      setIsMatching(true);

      setMatchingProgress(0);

      setLiveResults([]);

      setSchemes(prev =>
        prev.map(scheme => ({
          ...scheme,
          eligibilityResults: []
        }))
      );

      const token =
        localStorage.getItem("token");

      const profileRes = await fetch(
        `${baseURL}/api/user/profile`,
        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      );

      const profileData =
        await profileRes.json();

      if (!profileData.success) return;

      const streamResponse =
        await fetch(
          "/api/eligibility",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              profile:
                profileData.user,
              schemes,
              userId:
                profileData.user.id,
            }),
          }
        );

      if (!streamResponse.body) return;

      const reader =
        streamResponse.body.getReader();

      const decoder =
        new TextDecoder();

      while (true) {

        const { done, value } =
          await reader.read();

        if (done) break;

        const chunk =
          decoder.decode(value);

        const lines = chunk
          .split("\n")
          .filter(line =>
            line.startsWith("data:")
          );

        for (const line of lines) {

          const parsed = JSON.parse(
            line.replace("data: ", "")
          );

          if (parsed.type === "batch") {

            setMatchingProgress(
              parsed.progress
            );

            setLiveResults(prev => [
              ...prev,
              ...parsed.results
            ]);

            setSchemes(prevSchemes => {

              const updated =
                prevSchemes.map(
                  scheme => {

                    const match =
                      parsed.results.find(
                        r =>
                          r.schemeId ===
                          scheme.id
                      );

                    if (!match)
                      return scheme;

                    return {
                      ...scheme,
                      eligibilityResults:
                        [match]
                    };
                  }
                );

              updated.sort((a, b) => {

                const scoreA =
                  a.eligibilityResults?.[0]
                    ?.eligibilityScore || 0;

                const scoreB =
                  b.eligibilityResults?.[0]
                    ?.eligibilityScore || 0;

                return scoreB - scoreA;
              });

              return [...updated];
            });
          }

          if (parsed.type === "done") {

            setIsMatching(false);
          }

          if (parsed.type === "error") {

            setIsMatching(false);
          }
        }
      }

    } catch (err) {

      console.log(err);

      setIsMatching(false);
    }
  };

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
  if (!schemes.length) return;

  const interval = setInterval(() => {
    setCurrentIndex((prev) =>
      (prev + 3) % schemes.length
    );
  }, 2500); 

    return () => clearInterval(interval);
  }, [schemes]);

  const displaySchemes = isComplete
  ? schemes.filter(
      (scheme) =>
        scheme.eligibilityResults?.[0]?.isEligible
    )
  : schemes;

  function mergeSort(arr) {

    if (arr.length <= 1) return arr;

    const mid = Math.floor(arr.length / 2);

    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));

    return merge(left, right);
  }

  function merge(left, right) {

    const result = [];

    while (left.length && right.length) {

      const leftScore =
        left[0].eligibilityResults?.[0]?.eligibilityScore || 0;

      const rightScore =
        right[0].eligibilityResults?.[0]?.eligibilityScore || 0;

      if (leftScore > rightScore) {
        result.push(left.shift());
      } else {
        result.push(right.shift());
      }
    }

    return [...result, ...left, ...right];
  }

  const topSchemes = mergeSort(displaySchemes).slice(0, 10);

  const visibleSchemes =

    isComplete

      ? topSchemes

      : displaySchemes.slice(
          currentIndex,
          currentIndex + 3
        );

    // edge 
    if (
      !isComplete &&
      visibleSchemes.length < 3
    ) {

      visibleSchemes.push(
        ...displaySchemes.slice(
          0,
          3 - visibleSchemes.length
        )
      );
    }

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

              if (isComplete) {

                const rankedSchemes = data.sort((a, b) => {

                  const scoreA =
                    a.eligibilityResults?.[0]?.eligibilityScore || 0;

                  const scoreB =
                    b.eligibilityResults?.[0]?.eligibilityScore || 0;

                  return scoreB - scoreA;

                });

                setSchemes(rankedSchemes);

              } else {
                setSchemes(data);
              }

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

  const eligibilityCount =

    isMatching

      ? liveResults.filter(
          r => r.isEligible
        ).length

      : isComplete

        ? schemes.filter(s => {

            const eligibility =
              s.eligibilityResults?.[0];

            return (
              eligibility?.isEligible === true
            );

          }).length

        : 0;

  const avgScore =

    isMatching

      ? liveResults.reduce((acc, r) => {

          return acc + (
            r.eligibilityScore || 0
          );

        }, 0) /

        (liveResults.length || 1)

      : isComplete

        ? schemes.reduce((acc, s) => {

            const e =
              s.eligibilityResults?.[0];

            return acc + (
              e?.eligibilityScore || 0
            );

          }, 0) / schemes.length

        : 0;

 return (
  <div className="min-h-screen flex bg-linear-to-br from-slate-100 via-blue-50 to-slate-100">

    <div className="flex-1  max-w-6xl mx-auto">

      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-800">
          Welcome back 👋
        </h1>
        <p className="text-sm text-slate-500">
          Here’s an overview of your schemes and profile
        </p>
      </div>

       <div className="bg-blue-600 text-white rounded-xl p-5 mb-6 shadow-sm">
        <h2 className="text-lg font-semibold">
          {isComplete
            ? eligibilityCount > 0
              ? `Great! You qualify for ${eligibilityCount} schemes 🎯`
              : "No matching schemes found yet"
            : "Complete your profile to unlock schemes"}
        </h2>

        <p className="text-sm text-blue-100 mt-1">
          {isComplete
            ? eligibilityCount > 0
              ? "Explore schemes tailored to your profile"
              : "Try updating your profile for better matches"
            : "Add missing details to get accurate eligibility results"}
        </p>
      </div>

      {
        isMatching && (

          <div className="relative overflow-hidden bg-white border border-blue-100 rounded-2xl px-4 py-4 shadow-sm mb-5">

            <div className="absolute top-0 left-0 w-full h-1 bg-slate-100 overflow-hidden">

              <div
                className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-500"
                style={{
                  width: `${
                    (matchingProgress / schemes.length) * 100
                  }%`
                }}
              />

            </div>

            <div className="flex items-center justify-between gap-4">

              <div className="flex items-center gap-3 min-w-0">

                <div className="relative w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">

                  <div className="absolute inset-0 rounded-xl border border-blue-200 animate-pulse"></div>

                  <Brain
                    size={18}
                    className="text-blue-600 relative z-10"
                  />

                </div>

                <div className="min-w-0">

                  <div className="flex items-center gap-2 flex-wrap">

                    <h3 className="text-sm font-semibold text-[#183b5b]">
                      Eligibility Analysis Running
                    </h3>

                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>

                  </div>

                  <p className="text-xs text-slate-500 truncate mt-0.5">
                    Please don’t leave this page until analysis completes
                  </p>

                </div>

              </div>

              <div className="text-right flex-shrink-0">

                <p className="text-xl font-bold text-blue-600 leading-none">
                  {matchingProgress}
                </p>

                <p className="text-[11px] text-slate-500 mt-1">
                  / {schemes.length}
                </p>

              </div>

            </div>

          </div>
        )
      }

      <div className="grid md:grid-cols-3 gap-4 mb-6">

        <div className="bg-white border rounded-xl p-4 shadow-sm">
          <p className="text-xs text-slate-500">Eligible Schemes</p>
          <h2 className="text-2xl font-semibold text-green-600 mt-1">
            {eligibilityCount}
          </h2>
        </div>

        <div className="bg-white border rounded-xl p-4 shadow-sm">
          <p className="text-xs text-slate-500">Total Schemes</p>
          <h2 className="text-2xl font-semibold text-red-500 mt-1">
            {schemes.length}
          </h2>
        </div>

        <div className="bg-white border rounded-xl p-4 shadow-sm">
          <p className="text-xs text-slate-500">Avg Match Score</p>
          <h2 className="text-2xl font-semibold text-blue-600 mt-1">
            {(avgScore * 100).toFixed(0)}%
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

 <div>

  <div className="flex justify-between items-start mb-4">

    <div>

      <h3 className="text-sm font-semibold text-slate-700">

        {isComplete
          ? "Best Matches For You"
          : "Recommended Schemes"}

      </h3>

      <p className="text-xs text-slate-500 mt-0.5">

        {isComplete
          ? "Schemes ranked based on your eligibility score"
          : "Complete your profile to unlock personalized recommendations"}

      </p>

    </div>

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
        <div
          key={i}
          className="bg-white border rounded-xl p-4 animate-pulse"
        >
          <div className="h-4 bg-slate-200 rounded mb-2"></div>
          <div className="h-3 bg-slate-200 rounded mb-3"></div>
          <div className="h-3 w-1/2 bg-slate-200 rounded"></div>
        </div>
      ))}

    </div>

  ) : (

    <div className="grid md:grid-cols-3 gap-4 transition-all duration-500">

      {visibleSchemes.map((scheme, index) => {

        const eligibility = scheme.eligibilityResults?.[0];

        return (

          <div
            key={scheme.id}
            className="relative bg-white border rounded-xl p-4 shadow-sm hover:shadow-md transition"
          >

            <div className="flex items-start justify-between gap-2 mb-3">

              {isComplete && (

                <div className=" absolute top-3 right-15 w-7 h-7 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
                  #{index + 1}
                </div>

              )}

              <div className="flex flex-wrap gap-2">

                <span className="text-[10px] px-2 py-1 rounded bg-blue-50 text-blue-700 font-medium">
                  {scheme.category}
                </span>

                {eligibility && isComplete && (
                  <span
                    className={`text-[10px] px-2 py-1 rounded font-medium
                    ${
                      eligibility.isEligible
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {eligibility.isEligible
                      ? "Eligible"
                      : "Not Eligible"}
                  </span>
                )}

              </div>

              {eligibility && isComplete && (
                <div className="text-right">

                  <p
                    className={`text-sm font-bold
                    ${
                      eligibility.isEligible
                        ? "text-green-600"
                        : "text-red-500"
                    }`}
                  >
                    {(eligibility.eligibilityScore * 100).toFixed(0)}%
                  </p>

                  <p className="text-[10px] text-slate-400">
                    Match
                  </p>

                </div>
              )}

            </div>

            <h4 className="text-sm font-semibold text-slate-800 mb-2 line-clamp-1">
              {scheme.name}
            </h4>

            <p className="text-xs text-slate-600 mb-3 line-clamp-2 leading-relaxed">
              {scheme.description}
            </p>

            <div className="flex items-center justify-between mb-3">

              <p className="text-sm text-green-700 font-semibold">
                ₹ {scheme.benefitAmount || "Benefit"}
              </p>

              <span className="text-[10px] text-slate-500">
                {scheme.benefitType}
              </span>

            </div>

            <button
              onClick={() => router.push(`/schemes/${scheme.id}`)}
              className="text-xs text-blue-600 hover:underline"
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
  </div>
);
}