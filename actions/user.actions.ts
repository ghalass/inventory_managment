"use server";

import { prisma } from "@/lib/prisma";
import { userCreateDto } from "@/lib/types";
import { NextResponse } from "next/server";

export async function getUsers() {
  const users = await prisma.user.findMany();
  return users;
}

export async function createUser({ user }: { user: userCreateDto }) {
  try {
    if (!user.email || !user.name || !user.password) {
      return NextResponse.json(
        { error: "Email, password, name sont requis" },
        { status: 400 }
      );
    }
    const createdUser = await prisma.user.create({
      data: { email: user.email, name: user.name, password: user.password },
    });
    return NextResponse.json(createdUser, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create user" },
      { status: 500 }
    );
  }
}

export async function deleteUser(id: string) {
  await prisma.user.delete({ where: { id } });
}
