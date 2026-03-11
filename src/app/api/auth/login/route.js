import { prisma } from "@/lib/prisma";
import { sendConfirmationEmail } from "@/middlewares/confirmation";
import bcrypt from "bcryptjs";
import crypto from "crypto";

export async function POST(req) {
    try{
        const body = await req.json();
        console.log(body);
        const { email, password} = body;

        const existingUser = await prisma.user.findUnique({
            where: { email: email},
        });

        if(existingUser && existingUser.isVerified){

            const isPassEqual = await bcrypt.compare(password, existingUser.password);

            if(!isPassEqual){
                return Response.json(
                { message: "Incorrect password. Please try again.", success: false },
                { status: 403 }
                );
            }

            return Response.json({ 
            message: "Logged In!", 
            success: true, 
            }, { status: 200 });
        }

        return Response.json({error: "User not found!"}, {status: 400});


    }catch(error){
        console.error("Error logging in user:", error);
        return Response.json({ 
        message: "Internal Server Error", 
        success: false 
        }, { status: 500 });
    }
    
}