import { prisma } from "@/lib/prisma";
import validateSession from "@/middlewares/validateSession";

export async function GET(req,{params}) {
    try {
        const { id } = await params;

        if (!id) {
        return Response.json(
            { success: false, message: "Scheme ID is required" },
            { status: 400 }
        );
        }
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

        const scheme = await prisma.scheme.findUnique({
            where: {id},
            include: {
                documents:{
                    include: {
                        document: true,
                    },
                },
                eligibilityResults: {
                    where: {
                        userId: session.user.id, 
                    },
                },
            },
        });

        if (!scheme) {
             return Response.json(
            { success: false, message: "Scheme not found" },
            { status: 404 }
        );
        }

        const formattedScheme = {
        ...scheme,
        documents: scheme.documents.map((d) => d.document.name),
        };

        return Response.json(
            {
                success: true,
                data: formattedScheme,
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