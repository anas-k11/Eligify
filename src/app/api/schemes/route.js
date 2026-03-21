import { prisma } from "@/lib/prisma";
import validateSession from "@/middlewares/validateSession";

export async function GET(req) {
    try {
        const session = await validateSession(req);
        console.log("session:",session);

        if (!session.success) {
            return Response.json(
                {
                    success: false,
                    message: "Session invalid."
                },
                { status: 401 }
            );
        }

        console.log("hii");

        const schemes = await prisma.scheme.findMany({
            orderBy: {
                createdAt: "desc"
            }
        });

        return Response.json(
            {
                success: true,
                schemes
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