 import { OAuth2Client } from "google-auth-library";
 import { prisma } from "@/lib/prisma";
 import jwt from "jsonwebtoken";
 import crypto from "crypto";

 const client = new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    "http://localhost:3000/api/auth/google/callback"
 );

 export async function GET(req) {
    const { searchParams } = new URL(req.url);
    const code = searchParams.get("code");

    const { tokens } = await client.getToken(code);

    const ticket = await client.verifyIdToken({
        idToken: tokens.id_token,
        audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    const email = payload.email;
    const name = payload.name;

    let user = await prisma.user.findUnique({
        where: { email: email},
    });

    const sessionToken = crypto.randomBytes(32).toString("hex");

    if (!user) {
        user = await prisma.user.create({
        data: {
            email,
            name,
            sessionToken,
            provider: "google", 
        },
        });
    }

    const jwtToken = jwt.sign(
        { email: email, _id: user.id, sessionToken: user.sessionToken},
            process.env.JWT_SECRET,
        { expiresIn: "24h"}
    );

    return Response.redirect(
        `https://punjab-scheme-sahayak.vercel.app/auth-success?token=${jwtToken}`
    );


 }