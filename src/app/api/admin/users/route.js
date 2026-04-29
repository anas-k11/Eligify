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

        if (session.user.id === id) {
            return Response.json(
                {
                    success: false,
                    message: "You cannot delete your own account."
                },
                { status: 400 }
            );
        }

        const existingUser = await prisma.user.findUnique({
            where: { id }
        });

        if (!existingUser) {
            return Response.json(
                {
                    success: false,
                    message: "User not found."
                },
                { status: 404 }
            );
        }

        await prisma.eligibilityResult.deleteMany({
            where: {
                userId: id
            }
        });

        await prisma.user.delete({
            where: { id }
        });

        return Response.json(
            {
                success: true,
                message: "User deleted successfully."
            },
            { status: 200 }
        );

    } catch (error) {

        return Response.json(
            {
                success: false,
                message: "Failed to delete user."
            },
            { status: 500 }
        );

    }
}