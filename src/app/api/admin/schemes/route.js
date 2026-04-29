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