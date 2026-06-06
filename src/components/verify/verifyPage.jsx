"use client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";


export default function Verify(){

    const searchParams = useSearchParams();
    const email = searchParams.get("email");

    const router = useRouter();

    const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

    const [vDetails, setvDetails] = useState({code: "", email: ""});
    const [isDisabled, setIsDisabled] = useState(false);

    useEffect(() => {
    if (email) {
        setvDetails((prev) => ({ ...prev, email }));
    }
    }, [email]);

    const handleChange = (e) => {
        const {name,value} = e.target;
        setvDetails((prev)=>({...prev, [name]: value}))
    }

    const handleVerify = async (e) => {

        setIsDisabled(true);
        const { code, email } = vDetails;

        if(!code || !email){
          setIsDisabled(false);
          return toast.warning("Enter verification code.");
        }

        try{
            const response = await fetch(`${baseURL}/api/auth/verify`,{
                method: "POST", 
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(vDetails),
            });

            const data = await response.json();

            if(data.success){
                toast.success(data.message);
                router.push("/login");
             }else {
            toast.error(data.message || "Verification failed.");
            }

        }catch(error){
            toast.error("Request failed. Try again.");
        }finally{
            setIsDisabled(false);
        }
    }


return (
  <div className="min-h-screen flex flex-col md:grid md:grid-cols-2 bg-slate-100">

    {/* MOBILE */}
    <div className="md:hidden bg-linear-to-br from-blue-600 to-indigo-600 text-white px-6 py-10 rounded-b-3xl shadow-md">
      
        <div className="flex items-center">

          <div className="relative mr-3">

            <div className="w-10 h-10 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/10 rotate-12 shadow-lg"></div>

            <div className="absolute inset-0 flex items-center justify-center -rotate-12">

              <span className="text-white text-lg font-black">
                ✓
              </span>

            </div>

          </div>

          <div className="leading-none">

            <h1 className="text-[30px] md:text-[34px] font-black tracking-[-2px]">

              <span className="text-white">
                Eligi
              </span>

              <span className="text-cyan-200">
                fy
              </span>

            </h1>

            <p className="text-[10px] uppercase tracking-[3px] text-white/50 mt-1">
              SMART ELIGIBILITY PLATFORM
            </p>

          </div>

        </div>

      <p className="text-sm text-blue-100 mt-2">
        Verify your account to continue
      </p>
    </div>

    {/* LEFT → FORM */}
    <div className="flex items-start md:items-center justify-center px-4 -mt-8 md:mt-0 py-6 md:py-10">

      <Card className="w-full max-w-sm border rounded-xl shadow-lg bg-white">

        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-xl md:text-2xl font-semibold text-slate-800">
            Enter Code 🔐
          </CardTitle>

          <CardDescription className="text-xs md:text-sm text-slate-500">
            We sent a verification code to your email
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="grid gap-4 text-sm">

            <div>
              <Label className="text-xs text-slate-600">
                Verification Code
              </Label>

              <Input
                name="code"
                placeholder="••••••"
                value={vDetails.code}
                onChange={handleChange}
                className="h-11 mt-1 text-center tracking-[0.3em] text-lg font-medium"
              />
            </div>

          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-3 pt-4">

          <Button
            onClick={handleVerify}
            disabled={isDisabled}
            className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white"
          >
            Verify Account
          </Button>

          <p className="text-xs text-slate-500 text-center">
            Didn’t receive the code?
            <Button
              variant="link"
              className="text-blue-600 text-xs px-1"
              onClick={() => router.push("/login")}
            >
              Resend / Login
            </Button>
          </p>

        </CardFooter>

      </Card>

    </div>

    {/* RIGHT → DESKTOP */}
    <div className="hidden md:flex items-center justify-center bg-linear-to-br from-blue-600 to-indigo-600 text-white p-10">

      <div className="max-w-md space-y-5">

        <h2 className="text-3xl font-semibold leading-tight">
          Secure Verification
        </h2>

        <p className="text-sm text-blue-100">
          Enter the code sent to your email to activate your account.
        </p>

        <div className="space-y-3 text-sm text-blue-100">
          <p>✔ Secure account activation</p>
          <p>✔ Protect your personal data</p>
          <p>✔ Safe access to services</p>
        </div>

      </div>

    </div>

  </div>
);
 }