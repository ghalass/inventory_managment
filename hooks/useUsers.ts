"use client";

import { API } from "@/lib/constantes";
import { User, userCreateDto } from "@/lib/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

// =======================================================
// ✅ HOOK PRINCIPAL
// =======================================================
export function useUsers() {
  const queryClient = useQueryClient();

  // 🔹 FETCH USERS
  const usersQuery = useQuery<User[]>({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await fetch(`${API}/users`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur lors du chargement");
      return data;
    },
  });

  // 🔹 CREATE USER
  const createUser = useMutation<User, Error, userCreateDto>({
    mutationFn: async ({ email, name, password, role }) => {
      const res = await fetch(`${API}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, password, role }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur lors de la création");
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("Utilisateur ajouté avec succès !");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  // 🔹 UPDATE USER
  const updateUser = useMutation<
    User,
    Error,
    { id: string; email: string; name: string; password: string; role: string }
  >({
    mutationFn: async ({ id, email, name, password, role }) => {
      const res = await fetch(`${API}/users/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, password, role }),
      });

      const data = await res.json();
      if (!res.ok)
        throw new Error(data.error || "Erreur lors de la mise à jour");
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("Utilisateur modifié !");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  // 🔹 DELETE USER
  const deleteUser = useMutation<User, Error, { id: string }>({
    mutationFn: async ({ id }) => {
      const res = await fetch(`${API}/users/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok)
        throw new Error(data.error || "Erreur lors de la suppression");
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("Utilisateur supprimé !");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  return {
    usersQuery,
    createUser,
    updateUser,
    deleteUser,
  };
}
