import validateSession from "@/middlewares/validateSession";

export async function GET(req) {

    const session = await validateSession(req);

    if (!session.success) {
        return Response.json(
            {
                success: false
            },
            { status: 401 }
        );
    }

    return Response.json(
        {
            success: true,
            user: session.user
        },
        { status: 200 }
    );
}