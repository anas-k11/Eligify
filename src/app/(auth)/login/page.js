"use client";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function Login(){

    const [loginData, setloginData] = useState({email:"",password:""});
    const [isDisabled, setIsDisabled] = useState(false);

    const router = useRouter();

    const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

    const handleChange1 = (e) => {
        const { name,value} = e.target;
        setloginData((prev) => ({...prev,[name]: value}));
    }

    const handlelogin = async (e) =>{

        e.preventDefault();
        setIsDisabled(true);

        const {email,password} = loginData;

        if ( !email || !password ) {
          setIsDisabled(false);
          return toast.warning("Enter email and password.");
        }
        
        try{
            const response = await fetch(`${baseURL}/api/auth/login`,{
                method:"POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(loginData),
            })

            const data = await response.json();
            console.log(data.success);

            if(data.success){
                localStorage.setItem("token", data.jwtToken);
                localStorage.setItem("loggedInUser",data.user.name);
                localStorage.setItem("UserEmail",data.user.email);

                toast.success(data.message);
                if(data.role == "ADMIN"){
                  router.push("/admin/dashboard");
                }
                if(data.role == "USER"){
                  router.push("/dashboard");
                }
            }else {
            toast.error(data.message || "Login failed.");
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
        Find and apply for government schemes easily
      </p>
    </div>

    {/* LEFT → FORM */}
    <div className="flex items-start md:items-center justify-center px-4 -mt-8 md:mt-0 py-6 md:py-10">

      <Card className="w-full max-w-sm border rounded-xl shadow-lg bg-white">

        <CardHeader className="space-y-1">
          <CardTitle className="text-xl font-semibold text-slate-800">
            Welcome Back 👋
          </CardTitle>

          <CardDescription className="text-xs text-slate-500">
            Login to continue
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="grid gap-4 text-sm">

            <div>
              <Label className="text-xs text-slate-600">Email</Label>
              <Input
                name="email"
                type="email"
                placeholder="Enter your email"
                value={loginData.email}
                onChange={handleChange1}
                className="h-10 mt-1"
              />
            </div>

            <div>
              <Label className="text-xs text-slate-600">Password</Label>
              <Input
                name="password"
                type="password"
                placeholder="Enter your password"
                value={loginData.password}
                onChange={handleChange1}
                className="h-10 mt-1"
              />
            </div>

          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-3 pt-4">

          <Button
             onClick={() => {
              window.location.href = "/api/auth/google/login";
             }}
            variant="outline"
            className="w-full h-10 flex items-center justify-center gap-2 border-slate-300"
          >
            <img
              src="/google.svg"
              alt="google"
              className="w-4 h-4"
            />
            Continue with Google
          </Button>

          <div className="flex items-center gap-2 text-xs text-slate-400">
            <div className="flex-1 h-px bg-slate-200"></div>
            OR
            <div className="flex-1 h-px bg-slate-200"></div>
          </div>

          <Button
            onClick={handlelogin}
            disabled={isDisabled}
            className="w-full h-10 bg-blue-600 hover:bg-blue-700 text-white"
          >
            Login
          </Button>

          <p className="text-xs text-slate-500 text-center">
             Don’t have an account?
            <Button
              variant="link"
              className="text-blue-600 text-xs px-1"
              onClick={() => router.push("/register")}
            >
              Register
            </Button>
          </p>

        </CardFooter>

      </Card>

    </div>

    {/* RIGHT → DESKTOP ONLY */}
    <div className="hidden md:flex items-center justify-center bg-linear-to-br from-blue-600 to-indigo-600 text-white p-10">

      <div className="max-w-md space-y-4">

        <h2 className="text-3xl font-semibold leading-tight">
          Access Government Benefits Easily
        </h2>

        <p className="text-sm text-blue-100">
          Discover schemes tailored to your profile, check eligibility, and apply directly.
        </p>

        <div className="space-y-2 text-sm text-blue-100">
          <p>✔ Personalized recommendations</p>
          <p>✔ Eligibility filtering</p>
          <p>✔ Direct official links</p>
        </div>

      </div>

    </div>

  </div>
);
}