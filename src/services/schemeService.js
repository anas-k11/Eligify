import { toast } from "sonner";

export const fetchSchemes = async (router) => {
    const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

    try {
        const token = localStorage.getItem("token");

        if (!token) {
            router.replace("/login");
            return [];
        }

        const response = await fetch(`${baseURL}/api/schemes`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            }
        });

        if (response.status === 401) {
            localStorage.removeItem("token");
            localStorage.removeItem("loggedInUser");
            localStorage.removeItem("UserEmail");
            router.push("/");
            return [];
        }

        const data = await response.json();

        if (data.success) {
            return data.schemes || [];
        }

        toast.error(data.message || "Failed to load schemes.");
        return [];

    } catch (error) {
        toast.error("Request failed.");
        return [];
    }
};