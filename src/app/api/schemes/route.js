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
        include: {
            eligibilityResults: {
            where: {
                userId: session.user.id, 
            },
            },
        },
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