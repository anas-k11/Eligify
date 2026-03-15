import validateSession from "@/middlewares/validateSession";

export async function GET(req) {
    try {
        const session = validateSession(req);

        if (!session) {
            return Response.json(
                {
                    success: false,
                    message: "Session invalid."
                },
                { status: 401 }
            );
        }

        console.log(session.user);

        return Response.json(
            {
                success: true,
                user: session.user
            },
            { status: 200 }
        );

    } catch (error) {
        return Response.json(
            {
                success: false,
                message: "Request failed."
            },
            { status: 500 }
        );
    }
}