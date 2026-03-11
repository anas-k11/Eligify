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
import { useSearchParams } from "next/navigation";


export default function Verify(){

    const searchParams = useSearchParams();
    const email = searchParams.get("email");

    const router = useRouter();

    const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

    const [vDetails, setvDetails] = useState({code: "", email: email});
    const [isDisabled, setIsDisabled] = useState(false);

    const handleChange = (e) => {
        const {name,value} = e.target;
        setvDetails((prev)=>({...prev, [name]: value}))
    }

    const handleVerify = async (e) => {

        setIsDisabled(true);
        const { code, email } = vDetails;

        if(!code || !email){
          setIsDisabled(false);
          return toast.warning("Verification code required!");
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
            toast.error(data.message || "Verification failed");
            }

        }catch(error){
            toast.error("Something went wrong. Please try again.");
        }finally{
            setIsDisabled(false);
        }
    }


    return (
        <div className="flex items-center justify-center min-h-screen">
             <Card className="w-full max-w-sm">
                <CardHeader>
                    <CardTitle>Verify your Account</CardTitle>
                    <CardDescription>
                    Enter Verification below to verify your account
                    </CardDescription>
                    <CardAction>
                    <Button variant="link">Login</Button>
                    </CardAction>
                </CardHeader>
                <CardContent>
                <div className="grid gap-4 py-4">
                  <Label className="text-gray-700">Verification code:</Label>
                  <Input
                    name="code"
                    placeholder="Enter verification code"
                    value={vDetails.code}
                    onChange={handleChange}
                    required
                    className="rounded-xl"
                  />
                
                </div>
                </CardContent>
                <CardFooter className="flex-col gap-2">
                  <Button
                    type="submit"
                    onClick={handleVerify}
                    disabled={isDisabled}
                    className={`w-full bg-linear-to-r from-indigo-600 to-purple-600 text-white font-medium hover:brightness-110 rounded-xl
                      ${isDisabled? 'brightness-110' :''}
                      `}
                  >
                    verify
                  </Button>
                </CardFooter>
            </Card>
      </div>
    );
}