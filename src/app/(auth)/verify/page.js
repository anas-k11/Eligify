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
      <div className="flex items-center justify-center min-h-screen bg-slate-100 px-4">

        <Card className="w-full max-w-md border border-slate-200 shadow-sm">

          <CardHeader className=" ">
            <div className="space-y-1">
              <CardTitle className="text-xl font-semibold text-slate-800 tracking-tight">
                Verify Your Account
              </CardTitle>

              <CardDescription className="text-xs text-slate-500">
                Enter the verification code sent to your email
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className=" ">
            <div className="grid gap-4 text-sm">

              <div>
                <Label className="text-xs text-slate-600">
                  Verification Code
                </Label>

                <Input
                  name="code"
                  placeholder="Enter verification code"
                  value={vDetails.code}
                  onChange={handleChange}
                  required
                  className="h-10 mt-1 text-center tracking-widest"
                />
              </div>

            </div>
          </CardContent>

          <CardFooter className="flex flex-col gap-3 pt-5 border-t">

            <Button
              type="submit"
              onClick={handleVerify}
              disabled={isDisabled}
              className="w-full h-10 bg-blue-600 hover:bg-blue-700 text-white font-medium"
            >
              Verify Account
            </Button>

            <p className="text-xs text-slate-500 text-center">
              Didn’t receive the code?
              <Button variant="link" className="text-blue-600 text-xs px-1">
                Resend Code
              </Button>
            </p>

          </CardFooter>

        </Card>

      </div>
    );
 }