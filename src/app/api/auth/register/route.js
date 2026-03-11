import { prisma } from "@/lib/prisma";
import { sendConfirmationEmail } from "@/middlewares/confirmation";
import bcrypt from "bcryptjs";
import crypto from "crypto";

export async function POST(req) {
    try{
        const body = await req.json();
        console.log(body);
        const { name, email, password, state, district, village} = body;

        const existingUser = await prisma.user.findUnique({
            where: { email: email},
        });

        if(existingUser && existingUser.isVerified){
            return Response.json({error: "User already exists."}, {status: 400});
        }

        const confirmationCode = crypto.randomInt(100000, 999999).toString();
        const codeExpireAt = new Date(Date.now() + 10 * 60 * 1000);

        if(existingUser && !existingUser.isVerified){
            const user = await prisma.user.update({
                where: {email: email},
                data: { name,
                        password: await bcrypt.hash(password,10),
                        state, district, village,
                        otp: confirmationCode,
                        otpExpiry: codeExpireAt,
                    },
            })

            await sendConfirmationEmail(email,confirmationCode);

            console.log("User:",user);

            return Response.json({ 
            message: "Verification code sent.", 
            success: true, 
            }, { status: 200 });
        }

        await sendConfirmationEmail(email,confirmationCode);

        const user = await prisma.user.create({
            data: { name,
                    email,
                    password: await bcrypt.hash(password,10),
                    state, district, village,
                    otp: confirmationCode,
                    otpExpiry: codeExpireAt,
                },
        })

        console.log("User:",user);

        return Response.json({ 
        message: "Signup successful. Verify email.", 
        success: true, 
        }, { status: 200 });

    }catch(error){
        console.error("Error registering user:", error);
        return Response.json({ 
        message: "Registration failed.", 
        success: false 
        }, { status: 500 });
    }
    
}