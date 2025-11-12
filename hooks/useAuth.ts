"use client";

import { useUser } from "@/context/UserContext";
import { API } from "@/lib/constantes";
import { User, userLoginDto } from "@/lib/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

// =======================================================
// ✅ HOOK PRINCIPAL
// =======================================================
export function useAuth() {
  const queryClient = useQueryClient(); // ok ici
  const { refreshUser } = useUser(); // ✅ déplacer ici
  const router = useRouter(); // ✅ déplacer ici

  // 🔹 LOGIN USER
  const login = useMutation<User, Error, userLoginDto>({
    mutationFn: async ({ email, password }) => {
      const res = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      console.log("useAuth ==> login ==> data : ", data);

      if (!res.ok) {
        throw new Error(data.error || "Erreur lors de la connexion");
      }

      await refreshUser();
      router.push("/"); // redirection après login
      toast.success("Connecté avec succès !");

      return data; // data sera accessible avec mutateAsync
    },
  });

  const logout = async () => {
    try {
      // Logout côté serveur
      const res = await fetch(`${API}/auth/logout`, { method: "POST" });
      if (!res.ok) toast.error("Impossible de se déconnecter");

      // Invalidate currentUser query
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });

      // Refresh le contexte utilisateur
      await refreshUser();

      // Redirection vers login
      router.push("/login");

      toast.success("Déconnecté avec succès !");
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Erreur lors de la déconnexion");
    }
  };

  // 🔹 REGISTER
  const register = async (name: string, email: string, password: string) => {
    try {
      const res = await fetch(`${API}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) toast.error(data.error || "Erreur d'inscription");

      toast.success("Compte créé avec succès !");
      router.push("/login"); // redirection après inscription
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Erreur lors de l'inscription");
    }
  };

  return {
    logout,
    login,
    register,
  };
}
