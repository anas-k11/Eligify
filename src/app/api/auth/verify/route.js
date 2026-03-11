import { prisma } from "@/lib/prisma";

export async function POST(req) {

    try{
        const body = await req.json();
        const {code, email} = body;

        console.log(body);

        const existingUser = await prisma.user.findUnique({
            where: {email: email}
        })

        console.log(existingUser);

        if(existingUser.otp == code){
            await prisma.user.update({
                where:{email: email},
                data:{
                    isVerified:true,
                    otp:null
                }
            })
        }else{
            return Response.json({ message: "Invalid code."}, { status: 400 });
        }

        return Response.json({ 
        message: "Verification successful.", 
        success: true, 
        }, { status: 200 });

    }catch{
        console.error("Error registering user:", error);
        return Response.json({ message:  "Verification failed.",success: false }, { status: 500 });
    }
    
}