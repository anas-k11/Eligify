import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req) {
    try{
        const body = await req.json();
        console.log(body);
        const { name, email, password, state, district, village} = body;

        console.log("name:",name);

        const find = await prisma.user.findUnique({
            where: { email: email},
        });

        console.log(find);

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