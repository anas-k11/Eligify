"use client"
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function Schemes(){
const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

const [schemes, setSchemes] = useState([]);

const router = useRouter();

const handleUnauthorized = () => {
    toast.error("Session expired.");
    localStorage.removeItem("token");
    localStorage.removeItem("loggedInUser");
    router.replace("/");
};

useEffect(() => {
  const token = localStorage.getItem("token");
  if(!token){
    router.replace("/")
  }
    fetchSchemes();
}, []);

useEffect(() => {
    console.log(schemes);
}, [schemes]);

const fetchSchemes = async () => {
    try {
        const token = localStorage.getItem("token");

        if (!token) {
            handleUnauthorized();
        }

        const response = await fetch(`${baseURL}/api/schemes`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            }
        });

        console.log(response);

        if (response.status === 401) {
            handleUnauthorized();
        }

        const data = await response.json();

        if (data.success) {
            setSchemes(data.schemes || []);
        } else {
            toast.error(data.message || "Failed to load schemes.");
        }

    } catch (error) {
        toast.error("Request failed.");
    }
};

    return(
        <div>

        </div>
    )
}