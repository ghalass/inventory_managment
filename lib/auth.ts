import { prisma } from "./prisma";
import { verifyJwt } from "./jwt";

export async function getCurrentUser(cookies: {
  get: (key: string) => { value?: string } | undefined;
}) {
  const token = cookies.get("token")?.value;
  if (!token) return null;

  const decoded = verifyJwt(token) as { userId: string } | null;
  if (!decoded) return null;

  const user = await prisma.user.findUnique({
    where: { id: decoded.userId },
    select: { id: true, name: true, email: true, role: true }, // infos à exposer côté client
  });

  return user;
}
