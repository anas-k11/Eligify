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

    const [signupData, setSignupData] = useState({name:"",email:"",password:"",state:"",district:"",village:""});
    const [isDisabled, setIsDisabled] = useState(false);

    const router = useRouter();

    const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

    const handleChange1 = (e) => {
        const { name,value} = e.target;
        setSignupData((prev) => ({...prev,[name]: value}));
    }

    const handleSignup = async (e) =>{

        setIsDisabled(true);

        const {name,email,password,state,district,village} = signupData;

        if (!name || !email || !password || !state || !district || !village) {
          setIsDisabled(false);
          return toast.warning("Fill all fields.");
        }
         
        try{
            const response = await fetch(`${baseURL}/api/auth/register`,{
                method:"POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(signupData),
            })

            const data = await response.json();

            if(data.success){
                toast.success(data.message);
                router.push(`/verify?email=${email}`);
            }else {
            toast.error(data.message || "Signup failed.");
            }

        }catch(error){
            toast.error("Request failed. Try again.");
        }finally{
            setIsDisabled(false);
        }
    }

 return (
  <div className="min-h-screen grid md:grid-cols-2 bg-slate-100">

    {/* LEFT → FORM */}
    <div className="flex items-center justify-center px-6 py-10 bg-white">

      <Card className="w-full max-w-lg border-none shadow-none">

        <CardHeader>
          <CardTitle className="text-2xl font-semibold text-slate-800 tracking-tight">
            Citizen Registration
          </CardTitle>

          <CardDescription className="text-sm text-slate-500">
            Create your account to discover schemes tailored for you
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-2 gap-4 text-sm">

            <div className="col-span-2">
              <Label className="text-xs text-slate-600">Full Name</Label>
              <Input
                name="name"
                placeholder="Enter your full name"
                value={signupData.name}
                onChange={handleChange1}
                className="h-10 mt-1"
              />
            </div>

            <div className="col-span-2">
              <Label className="text-xs text-slate-600">Email Address</Label>
              <Input
                name="email"
                type="email"
                placeholder="Enter email address"
                value={signupData.email}
                onChange={handleChange1}
                className="h-10 mt-1"
              />
            </div>

            <div className="col-span-2">
              <Label className="text-xs text-slate-600">Password</Label>
              <Input
                name="password"
                type="password"
                placeholder="Create password"
                value={signupData.password}
                onChange={handleChange1}
                className="h-10 mt-1"
              />
            </div>

            <div>
              <Label className="text-xs text-slate-600">State</Label>
              <Input
                name="state"
                placeholder="State"
                value={signupData.state}
                onChange={handleChange1}
                className="h-10 mt-1"
              />
            </div>

            <div>
              <Label className="text-xs text-slate-600">District</Label>
              <Input
                name="district"
                placeholder="District"
                value={signupData.district}
                onChange={handleChange1}
                className="h-10 mt-1"
              />
            </div>

            <div className="col-span-2">
              <Label className="text-xs text-slate-600">Village / Town</Label>
              <Input
                name="village"
                placeholder="Village or Town"
                value={signupData.village}
                onChange={handleChange1}
                className="h-10 mt-1"
              />
            </div>

          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-4 pt-4">

          <Button
            onClick={handleSignup}
            disabled={isDisabled}
            className="w-full h-10 bg-blue-600 hover:bg-blue-700 text-white"
          >
            Create Account
          </Button>

          <p className="text-xs text-slate-500 text-center">
            Already registered?
            <Button
              variant="link"
              className="text-blue-600 text-xs px-1"
              onClick={() => router.push("/login")}
            >
              Login here
            </Button>
          </p>

        </CardFooter>

      </Card>

    </div>

    {/* RIGHT → DESIGN */}
    <div className="hidden md:flex items-center justify-center bg-linear-to-br from-blue-600 to-indigo-600 text-white p-10">

      <div className="max-w-md space-y-5">

        <h2 className="text-3xl font-semibold leading-tight">
          Find the Right Schemes for You
        </h2>

        <p className="text-sm text-blue-100">
          Register to get personalized recommendations based on your profile and access benefits designed for you.
        </p>

        <div className="space-y-3 text-sm text-blue-100">

          <div className="flex items-center gap-2">
            <span>✔</span>
            <p>Check eligibility instantly</p>
          </div>

          <div className="flex items-center gap-2">
            <span>✔</span>
            <p>Explore government schemes easily</p>
          </div>

          <div className="flex items-center gap-2">
            <span>✔</span>
            <p>Apply through official portals</p>
          </div>

        </div>

      </div>

    </div>

  </div>
);
}