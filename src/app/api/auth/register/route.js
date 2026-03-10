import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req) {
    try{
        const body = await req.json();
        const { name, email, password, state, district, village} = body;

        const find = prisma.user.findUnique({
            where: { email: email},
        });

        if(find){
            return Response.json({error: "User already registered!"}, {status: 400});
        }

        const user = await prisma.user.create({
            data: { name, email, password, state, district, village},
        })

        console.log("User created:",user);

        return Response.json({message: "User successfully registered!"}, {status:200});

    }catch(error){
        console.log(error);
    }
    
}