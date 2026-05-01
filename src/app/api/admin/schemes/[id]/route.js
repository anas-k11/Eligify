import { prisma } from "@/lib/prisma";
import validateSession from "@/middlewares/validateSession";

export async function DELETE(req, context) {
    try {
        const session = await validateSession(req);

        if (!session.success) {
            return Response.json(
                {
                    success: false,
                    message: "Session invalid."
                },
                { status: 401 }
            );
        }

        const { id } = await context.params;

        const existingScheme = await prisma.scheme.findUnique({
            where: { id }
        });

        if (!existingScheme) {
            return Response.json(
                {
                    success: false,
                    message: "Scheme not found."
                },
                { status: 404 }
            );
        }

        await prisma.eligibilityResult.deleteMany({
            where: {
                schemeId: id
            }
        });

        await prisma.schemeDocument.deleteMany({
            where: {
                schemeId: id
            }
        });

        await prisma.scheme.delete({
            where: { id }
        });

        return Response.json(
            {
                success: true,
                message: "Scheme deleted successfully."
            },
            { status: 200 }
        );

    } catch (error) {
        console.log(error)

        return Response.json(
            {
                success: false,
                message: "Failed to delete scheme."
            },
            { status: 500 }
        );

    }
}


export async function PUT(req, context) {
    try {

        const session = await validateSession(req);

        if (!session.success) {
            return Response.json(
                {
                    success: false,
                    message: "Session invalid."
                },
                { status: 401 }
            );
        }

        const { id } = await context.params;

        const existingScheme = await prisma.scheme.findUnique({
            where: { id }
        });

        if (!existingScheme) {
            return Response.json(
                {
                    success: false,
                    message: "Scheme not found."
                },
                { status: 404 }
            );
        }

        const body = await req.json();

        const {
            name,
            description,
            category,
            state,
            district,
            benefitType,
            benefitAmount,
            maxBenefit,
            applicationLink,
            minAge,
            maxAge,
            maxIncome,
            allowedGender,
            allowedCaste,
            residenceType,
            educationRequired,
            maritalStatus,
            occupation,
            houseType,
            disabilityType,
            landholdingLimit,
            farmerOnly,
            widowOnly,
            disabilityRequired,
            isActive,
            documents
        } = body;

        await prisma.schemeDocument.deleteMany({
            where: {
                schemeId: id
            }
        });

        const updatedScheme = await prisma.scheme.update({
            where: { id },

            data: {
                name,
                description,
                category,

                state,
                district: district || null,

                benefitType,

                benefitAmount: benefitAmount
                    ? parseFloat(benefitAmount)
                    : null,

                maxBenefit: maxBenefit
                    ? parseFloat(maxBenefit)
                    : null,

                applicationLink,

                minAge: minAge
                    ? parseInt(minAge)
                    : null,

                maxAge: maxAge
                    ? parseInt(maxAge)
                    : null,

                maxIncome: maxIncome
                    ? parseFloat(maxIncome)
                    : null,

                allowedGender: allowedGender || null,
                allowedCaste: allowedCaste || null,
                residenceType: residenceType || null,
                educationRequired: educationRequired || null,

                landholdingLimit: landholdingLimit
                    ? parseFloat(landholdingLimit)
                    : null,

                farmerOnly,
                widowOnly,
                disabilityRequired,

                isActive,

                documents: documents?.length
                    ? {
                        create: documents.map((doc) => ({
                            document: {
                                connect: {
                                    id: doc.documentId
                                }
                            }
                        }))
                    }
                    : undefined
            },

            include: {
                documents: {
                    include: {
                        document: true
                    }
                }
            }
        });

        return Response.json(
            {
                success: true,
                message: "Scheme updated successfully.",
                scheme: updatedScheme
            },
            { status: 200 }
        );

    } catch (error) {

        console.log(error);

        return Response.json(
            {
                success: false,
                message: "Failed to update scheme."
            },
            { status: 500 }
        );

    }
}