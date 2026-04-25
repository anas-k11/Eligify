import { prisma } from "@/lib/prisma";

export async function GET(req) {
    try {
        const schemes = await prisma.scheme.findMany({
            orderBy: {
                createdAt: "desc"
            }
        });

        return Response.json(
            {
                success: true,
                schemes,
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