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

        const documents = await prisma.document.findMany({
            orderBy: {
                createdAt: "desc"
            }
        });

        return Response.json(
            {
                success: true,
                documents,
            },
            { status: 200 }
        );

    } catch (error) {
        return Response.json(
            {
                success: false,
                message: "Failed to fetch documents."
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

        const existingDocument = await prisma.document.findUnique({
            where: { id }
        });

        if (!existingDocument) {
            return Response.json(
                {
                    success: false,
                    message: "Document not found."
                },
                { status: 404 }
            );
        }

        await prisma.document.delete({
            where: { id }
        });

        return Response.json(
            {
                success: true,
                message: "Document deleted successfully."
            },
            { status: 200 }
        );

    } catch (error) {

        return Response.json(
            {
                success: false,
                message: "Failed to delete document."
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

        const { name } = body;

        if (!name) {
            return Response.json(
                {
                    success: false,
                    message: "Document name is required."
                },
                { status: 400 }
            );
        }

        const existingDocument = await prisma.document.findFirst({
            where: {
                name: {
                    equals: name,
                    mode: "insensitive"
                }
            }
        });

        if (existingDocument) {
            return Response.json(
                {
                    success: false,
                    message: "Document already exists."
                },
                { status: 409 }
            );
        }

        const document = await prisma.document.create({
            data: {
                name
            }
        });

        return Response.json(
            {
                success: true,
                message: "Document created successfully.",
                document
            },
            { status: 201 }
        );

    } catch (error) {

        return Response.json(
            {
                success: false,
                message: "Failed to create document."
            },
            { status: 500 }
        );

    }
}