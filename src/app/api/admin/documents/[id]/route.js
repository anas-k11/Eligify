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