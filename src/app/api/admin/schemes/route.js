import { prisma } from "@/lib/prisma";
import validateSession from "@/middlewares/validateSession";

export async function GET(req) {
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

        const schemes = await prisma.scheme.findMany({
            orderBy: {
                createdAt: "desc"
            },

            include: {
                documents: {
                    select: {
                     documentId: true
                    }
                }
            }
        });

        return Response.json(
            {
                success: true,
                schemes,
                user: session.user
            },
            { status: 200 }
        );

    } catch (error) {

        return Response.json(
            {
                success: false,
                message: "Failed to fetch schemes."
            },
            { status: 500 }
        );

    }
}

export async function DELETE(req, { params }) {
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

        const { id } = params;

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

        return Response.json(
            {
                success: false,
                message: "Failed to delete scheme."
            },
            { status: 500 }
        );

    }
}

export async function POST(req) {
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

            documentIds
        } = body;


        const existingScheme = await prisma.scheme.findFirst({
            where: {
                name: {
                    equals: name,
                    mode: "insensitive"
                }
            }
        });

        if (existingScheme) {
            return Response.json(
                {
                    success: false,
                    message: "Scheme already exists."
                },
                { status: 409 }
            );
        }

        const scheme = await prisma.scheme.create({
            data: {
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

                documents: documentIds?.length
                    ? {
                        create: documentIds.map((documentId) => ({
                            document: {
                                connect: { id: documentId }
                            }
                        }))
                    }
                    : undefined
            },

            include: {
                documents: true
            }
        });

        return Response.json(
            {
                success: true,
                message: "Scheme created successfully.",
                scheme
            },
            { status: 201 }
        );

    } catch (error) {

        console.log(error);

        return Response.json(
            {
                success: false,
                message: "Failed to create scheme."
            },
            { status: 500 }
        );

    }
}