import { prisma } from "@/lib/prisma";
import jwt from "jsonwebtoken";

const validateSession = async (req) => {
    try{
        const authHeader = req.headers.get("authorization");

        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return { status: 403,success:false, message: "Unauthorized, JWT token is required" };
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token,process.env.JWT_SECRET);

        const user = await prisma.user.findUnique({
            where: {email: decoded.email},
        });

        if(!user || user.sessionToken != decoded.sessionToken){
             return { status: 401,success: false, message: "Session expired. Login again." };
        }

        return { status: 200, success: true, user: user };

    }catch(error){
        console.error("Session validation error:", error);

        if (error.name === "TokenExpiredError") {
            return {
                status: 401,
                success: false,
                message: "Session expired. Please login again.",
            };
        }
        return { status: 401,success: false, message: "Invalid session" };
    }
};

export default validateSession;