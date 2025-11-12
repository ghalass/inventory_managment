// app/api/v1/auth/login/route.ts

import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { signJwt } from "@/lib/jwt";

export async function POST(req: Request) {
  const { email, password } = await req.json();
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || !(await bcrypt.compare(password, user.password)))
    return NextResponse.json(
      { error: "Email ou mot de passe incorrect!" },
      { status: 401 }
    );

  const token = signJwt({
    userId: user.id,
    email: user.email,
    role: user.role,
  });

  const response = NextResponse.json({ message: "Logged in" });
  response.cookies.set("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 7 * 24 * 60 * 60, // 7 jours
  });

  return response;
}
