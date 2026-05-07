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

        const users = await prisma.user.findMany({
            orderBy: {
                createdAt: "desc"
            }
        });

        return Response.json(
            {
                success: true,
                users,
            },
            { status: 200 }
        );

    } catch (error) {
        return Response.json(
            {
                success: false,
                message: "Failed to fetch users."
            },
            { status: 500 }
        );
    }
}

