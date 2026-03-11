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
          return toast.warning("All details are required!");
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
            toast.error(data.message || "Signup failed");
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
                    <CardTitle>Create Account</CardTitle>
                    <CardDescription>
                    Enter your details below to create account
                    </CardDescription>
                    <CardAction>
                    <Button variant="link">Login</Button>
                    </CardAction>
                </CardHeader>
                <CardContent>
                <div className="grid gap-4 py-4">
                  <Label className="text-gray-700">Full Name:</Label>
                  <Input
                    name="name"
                    placeholder="Enter your name"
                    value={signupData.name}
                    onChange={handleChange1}
                    required
                    className="rounded-xl"
                  />
                  <Label className="text-gray-700">Email:</Label>
                  <Input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={signupData.email}
                    onChange={handleChange1}
                    required
                    className="rounded-xl"
                  />
                  <Label className="text-gray-700">Password:</Label>
                  <Input
                    name="password"
                    type="password"
                    placeholder="Password"
                    value={signupData.password}
                    onChange={handleChange1}
                    required
                    className="rounded-xl"
                  />
                   <Label className="text-gray-700">State:</Label>
                  <Input
                    name="state"
                    placeholder="Enter your state"
                    value={signupData.state}
                    onChange={handleChange1}
                    required
                    className="rounded-xl"
                  />
                  <Label className="text-gray-700">District:</Label>
                  <Input
                    name="district"
                    placeholder="Enter your district"
                    value={signupData.district}
                    onChange={handleChange1}
                    required
                    className="rounded-xl"
                  />
                  <Label className="text-gray-700">Village:</Label>
                  <Input
                    name="village"
                    placeholder="Enter your village"
                    value={signupData.village}
                    onChange={handleChange1}
                    required
                    className="rounded-xl"
                  />
                </div>
                </CardContent>
                <CardFooter className="flex-col gap-2">
                  <Button
                    type="submit"
                    onClick={handleSignup}
                    disabled={isDisabled}
                    className={`w-full bg-linear-to-r from-indigo-600 to-purple-600 text-white font-medium hover:brightness-110 rounded-xl
                      ${isDisabled? 'brightness-110' :''}
                      `}
                  >
                    Register
                  </Button>
                </CardFooter>
            </Card>
      </div>
    );
}