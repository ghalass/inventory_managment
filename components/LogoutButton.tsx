import { API } from "@/lib/constantes";
import { useQueryClient } from "@tanstack/react-query";
import { LogOut } from "lucide-react";

export default function LogoutButton() {
  const queryClient = useQueryClient();

  const handleLogout = async () => {
    await fetch(`${API}/auth/logout`, { method: "POST" });
    queryClient.invalidateQueries({ queryKey: ["currentUser"] });
    window.location.href = "/login";
  };

  return (
    <button
      onClick={handleLogout}
      className="flex items-center gap-1 text-slate-600 hover:text-slate-950 hover:cursor-pointer"
    >
      <LogOut size={20} /> Logout
    </button>
  );
}
