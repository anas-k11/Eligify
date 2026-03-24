import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import { use } from "react";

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
                { message: "Invalid email or password.", success: false },
                { status: 403 }
                );
            }

            const sessionToken = crypto.randomBytes(32).toString("hex");

            await prisma.user.update({
                where:{ email: email },
                data:{ sessionToken: sessionToken }
            })

            const user = await prisma.user.findUnique({
                where:{email},
            });

            const jwtToken = jwt.sign(
                { email: email, _id: user.id, sessionToken: user.sessionToken},
                  process.env.JWT_SECRET,
                { expiresIn: "24h"}
            );

            return Response.json({ 
            message: "Login successful.", 
            success: true, 
            role: user.role,
            jwtToken,
             user: {
                email: user.email,
                name: user.name
            }
            }, { status: 200 });
        }

        return Response.json({message: "User not found!"}, {status: 400});


    }catch(error){
        console.error("Error logging in user:", error);
        return Response.json({ 
        message: "Something went wrong. Please try again later.", 
        success: false 
        }, { status: 500 });
    }
    
}