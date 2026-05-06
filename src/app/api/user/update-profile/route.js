import { prisma } from "@/lib/prisma";
import validateSession from "@/middlewares/validateSession";

export async function POST(req) {
    try {
        const body = await req.json();
        const session = await validateSession(req);

        if(!session){
            return Response.json({ message: session.message, success: false }, { status: session.status });
        }

        const {
            name,
            email,
            password,
            state,
            district,
            block,
            village,
            residenceType,
            age,
            gender,
            maritalStatus,
            income,
            bplStatus,
            caste,
            occupation,
            education,
            disabilityStatus,
            disability,
            ownHouse,
            houseType,
            isFarmer,
            landholding
        } = body;

        await prisma.user.update({
            where: { email },
            data: {
                name,
                password,
                state,
                district,
                block,
                village,
                residenceType,
                age,
                gender,
                maritalStatus,
                income,
                bplStatus,
                caste,
                occupation,
                education,
                disabilityStatus,
                disability,
                ownHouse,
                houseType,
                isFarmer,
                landholding
            }
        });

        return Response.json(
            {
                success: true,
                message: "Profile updated.",
                userId: session.user.id,
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("Error updating profile:", error);

        return Response.json(
            {
                success: false,
                message: "Update failed."
            },
            { status: 500 }
        );
    }
}