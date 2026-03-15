"use client"
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard(){

    const router = useRouter();

    // useEffect(()=>{
    //   const token = localStorage.getItem("token");
    //   if(!token){
    //     router.replace("/login")
    //   }
    // });

    return (
        <div>
            <h1>Government Scheme Dashboard</h1>
        </div>
    );
}