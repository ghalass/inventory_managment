"use client";

import { useUser } from "@/context/UserContext";
import Link from "next/link";
import LogoutButton from "./LogoutButton";

export default function Navbar() {
  const { user } = useUser();

  return (
    <nav className="p-4 bg-slate-200 shadow-md flex justify-between">
      <Link href="/">Home</Link>
      <div className="flex gap-2">
        {user ? (
          <>
            <span className="">
              Bienvenue, {user.name} | {user.role}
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
