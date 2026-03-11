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

        setIsDisabled(true);

        const {email,password} = loginData;

        if ( !email || !password ) {
          setIsDisabled(false);
          return toast.warning("All details are required!");
        }
         
        try{
            const response = await fetch(`${baseURL}/api/auth/login`,{
                method:"POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(loginData),
            })

            const data = await response.json();

            if(data.success){
                toast.success(data.message);
                console.log(data.jwtToken);
                router.push("/dashboard");
            }else {
            toast.error(data.message || "login failed");
            }

        }catch(error){
            toast.error("Something went wrong. Please try again.");
        }finally{
            setIsDisabled(false);
        }
    }

    return(

      <div className="flex items-center justify-center min-h-screen">
             <Card className="w-full max-w-sm">
                <CardHeader>
                    <CardTitle>Login</CardTitle>
                    <CardDescription>
                    Enter your details below to login into your account
                    </CardDescription>
                    <CardAction>
                    <Button variant="link">Login</Button>
                    </CardAction>
                </CardHeader>
                <CardContent>
                <div className="grid gap-4 py-4">
                  <Label className="text-gray-700">Email:</Label>
                  <Input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={loginData.email}
                    onChange={handleChange1}
                    required
                    className="rounded-xl"
                  />
                  <Label className="text-gray-700">Password:</Label>
                  <Input
                    name="password"
                    type="password"
                    placeholder="Password"
                    value={loginData.password}
                    onChange={handleChange1}
                    required
                    className="rounded-xl"
                  />
                </div>
                </CardContent>
                <CardFooter className="flex-col gap-2">
                  <Button
                    type="submit"
                    onClick={handlelogin}
                    disabled={isDisabled}
                    className={`w-full bg-linear-to-r from-indigo-600 to-purple-600 text-white font-medium hover:brightness-110 rounded-xl
                      ${isDisabled? 'brightness-110' :''}
                      `}
                  >
                    Login
                  </Button>
                </CardFooter>
            </Card>
      </div>
    );
}