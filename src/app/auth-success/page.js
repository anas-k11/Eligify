"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AuthSuccess() {
  const router = useRouter();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    const email = params.get("email");
    const name = params.get("name");

    if (token) {
      localStorage.setItem("token", token);
      localStorage.setItem("loggedInUser",name);
      localStorage.setItem("UserEmail",email);
      setTimeout(() => router.replace("/dashboard"), 1200);
    } else {
      router.push("/login");
    }
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f4f8fc] px-6">

      <div className="text-center space-y-6">

        <h1 className="text-xl font-semibold text-[#163b63]">
          YojanaSetu
        </h1>

        <div className="flex justify-center">
          <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
        </div>

        <div>
          <p className="text-sm font-medium text-[#183b5b]">
            Logging you in...
          </p>
          <p className="text-xs text-[#53697d] mt-1">
            Redirecting to your dashboard
          </p>
        </div>

      </div>

    </div>
  );
}