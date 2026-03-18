"use client"
import { useEffect, useState } from "react";

export default function Schemes(){

    const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

    const [schemes, setSchemes] = useState();

    const handleUnauthorized = () => {
        toast.error("You’ve been logged out because you signed in on another device.");
        localStorage.removeItem("token");
        localStorage.removeItem("loggedInUser");
        router.push("/");
    };

    useEffect(() => {
        fetchSchemes();
    },[]);

    useEffect(()=>{
      console.log(schemes)
    },[schemes]);


    const fetchSchemes = async ()=> {
        try{
            const token = localStorage.getItem("token");
            if(!token) handleUnauthorized();

            const response = await fetch(`${baseURL}/api/schemes`,{
                method: "GET",
                headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
                }, 
            });

            if (response.status === 401) {
                handleUnauthorized();
            }

            const data = await response.json();

            if(data.success){
               setSchemes(data.schemes);
            }

        }catch{

        }
    }

    return(
        <div>

        </div>
    )
}