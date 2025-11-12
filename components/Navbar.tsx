"use client";

import { useUser } from "@/context/UserContext";
import Link from "next/link";
import LogoutButton from "./LogoutButton";

export default function Navbar() {
  const { user } = useUser();

  return (
    <nav className="p-4 bg-slate-200 shadow-md flex justify-between">
      <div className="flex gap-2 items-center">
        <Link href="/">Home</Link>
        <Link href="/sites">Sites</Link>
        <Link href="/users">Users</Link>
      </div>
      <div className="flex gap-2">
        {user ? (
          <>
            <span className="flex gap-1 items-center ">
              <span>Bienvenue,</span>
              <Link
                href="/profile"
                className="border px-2 rounded-xl bg-slate-50 shadow-md hover:bg-slate-200 "
              >
                {user.name} | {user.role}
              </Link>
            </span>
            <LogoutButton />
          </>
        ) : (
          <>
            <Link href="/login" className="">
              Login
            </Link>
            <Link href="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
