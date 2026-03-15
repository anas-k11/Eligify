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
    <div className="flex items-center justify-center min-h-screen bg-slate-100 px-4">
      
      <Card className="w-full max-w-md border border-slate-200 shadow-sm">

        <CardHeader className=" ">
          <div className="space-y-1">
            <CardTitle className="text-xl font-semibold text-slate-800 tracking-tight">
              Login
            </CardTitle>

            <CardDescription className="text-xs text-slate-500">
              Enter your credentials to access your account.
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="">
          <div className="grid gap-4 text-sm">

            {/* Email */}
            <div>
              <Label className="text-xs text-slate-600">Email Address</Label>
              <Input
                name="email"
                type="email"
                placeholder="Enter your email"
                value={loginData.email}
                onChange={handleChange1}
                required
                className="h-9 mt-1"
              />
            </div>

            {/* Password */}
            <div>
              <Label className="text-xs text-slate-600">Password</Label>
              <Input
                name="password"
                type="password"
                placeholder="Enter your password"
                value={loginData.password}
                onChange={handleChange1}
                required
                className="h-9 mt-1"
              />
            </div>

          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-3 pt-5 border-t">

          <Button
            type="submit"
            onClick={handlelogin}
            disabled={isDisabled}
            className="w-full h-10 bg-blue-600 hover:bg-blue-700 text-white font-medium"
          >
            Login
          </Button>

          <p className="text-xs text-slate-500 text-center">
            Don’t have an account?
            <Button variant="link" className="text-blue-600 text-xs px-1"
             onClick={ ()=> router.push("/register") }
            >
              Register here
            </Button>
          </p>

        </CardFooter>

      </Card>

    </div>
  );
}