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

            documents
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
                message: "Scheme created successfully.",
                scheme
            },
            { status: 201 }
        );

    } catch (error) {

        return Response.json(
            {
                success: false,
                message: "Failed to create scheme."
            },
            { status: 500 }
        );

    }
}