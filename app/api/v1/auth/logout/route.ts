import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ ok: true });

  // Supprimer le cookie
  response.cookies.set({
    name: "token",
    value: "",
    maxAge: 0,
    path: "/", // très important pour supprimer le cookie sur tout le site
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  });

  return response;
}
