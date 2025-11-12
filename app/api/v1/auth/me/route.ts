import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { verifyJwt } from "@/lib/jwt";

export async function GET() {
  // ✅ await cookies() pour obtenir le cookieStore
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  console.log(token);

  if (!token) return NextResponse.json({ user: null });

  const decoded = verifyJwt(token) as { userId: string } | null;
  if (!decoded) return NextResponse.json({ user: null });

  const user = await prisma.user.findUnique({
    where: { id: decoded.userId },
    select: { id: true, name: true, email: true, role: true },
  });

  return NextResponse.json({ user });
}
