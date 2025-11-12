"use client";

import { useAuth } from "@/hooks/useAuth";
import { LogOut } from "lucide-react";

export default function LogoutButton() {
  const { logout } = useAuth();

  return (
    <button
      onClick={logout}
      className="flex items-center gap-1 text-slate-600 hover:text-slate-950 hover:cursor-pointer"
    >
      <LogOut size={20} /> Logout
    </button>
  );
}
