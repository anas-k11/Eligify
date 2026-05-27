import { prisma } from "@/lib/prisma";
import validateSession from "@/middlewares/validateSession";

export async function POST(req) {
    try {

        const body = await req.json();

        const session = await validateSession(req);

        if (!session.success) {
            return Response.json(
                {
                    success: false,
                    message: session.message
                },
                { status: 401 }
            );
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

        const baseFields = [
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
            ownHouse,
            isFarmer
        ];

        if (age < 0) {
            return Response.json(
                {
                    success: false,
                    message: "Age cannot be negative."
                },
                { status: 400 }
            );
        }

        if (income < 0) {
            return Response.json(
                {
                    success: false,
                    message: "Income cannot be negative."
                },
                { status: 400 }
            );
        }

        if (landholding < 0) {
            return Response.json(
                {
                    success: false,
                    message: "Landholding cannot be negative."
                },
                { status: 400 }
            );
        }

        const baseValid = baseFields.every(
            (field) =>
                field !== null &&
                field !== undefined &&
                field !== ""
        );

        const disabilityValid =
            disabilityStatus === false ||
            (
                disabilityStatus === true &&
                disability &&
                disability !== ""
            );

        const houseValid =
            ownHouse === false ||
            (
                ownHouse === true &&
                houseType &&
                houseType !== ""
            );

        const farmerValid =
            isFarmer === false ||
            (
                isFarmer === true &&
                landholding !== null &&
                landholding !== undefined &&
                landholding !== ""
            );

        const profileCompleted =
            baseValid &&
            disabilityValid &&
            houseValid &&
            farmerValid;

        await prisma.user.update({

            where: {
                id: session.user.id
            },

            data: {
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
                landholding,

                profileCompleted
            }

        });

        return Response.json(
            {
                success: true,
                message: "Profile updated successfully.",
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