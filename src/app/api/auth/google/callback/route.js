import { OAuth2Client } from "google-auth-library";
import { prisma } from "@/lib/prisma";
import jwt from "jsonwebtoken";
import crypto from "crypto";

const client = new OAuth2Client(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  process.env.GOOGLE_REDIRECT_URI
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

  const sessionToken = crypto.randomBytes(32).toString("hex");

  const user = await prisma.$transaction(async (tx) => {
    let existing = await tx.user.findUnique({
      where: { email },
    });

    if (existing && !existing.isVerified) {
      await tx.user.delete({
        where: { email },
      });

      existing = null;
    }

    if (!existing) {
      return await tx.user.create({
        data: {
          email,
          name,
          sessionToken,
          provider: "google",
          isVerified: true,
        },
      });
    }

    return await tx.user.update({
      where: { email },
      data: {
        sessionToken,
      },
    });
  });

  const jwtToken = jwt.sign(
    { email: user.email, _id: user.id, sessionToken: user.sessionToken },
    process.env.JWT_SECRET,
    { expiresIn: "24h" }
  );

  return Response.redirect(
    `https://punjab-scheme-sahayak.vercel.app/auth-success?token=${jwtToken}&email=${encodeURIComponent(email)}&name=${encodeURIComponent(name)}`
  );
}