"use client";

import { useUsers } from "@/hooks/useUsers";
import { LucideTrash2, Pencil } from "lucide-react";
import { useState } from "react";
import { User } from "@/lib/types";

export default function UsersPage() {
  const { usersQuery, createUser, updateUser, deleteUser } = useUsers();

  const [formData, setFormData] = useState<Partial<User>>({
    email: "",
    password: "",
    name: "",
    role: "",
  });

  enum Operation {
    CREATE,
    UPDATE,
    DELETE,
    READ,
  }

  const [op, setOp] = useState<Operation>(Operation.READ);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    switch (op) {
      case Operation.CREATE:
        createUser.mutate({
          email: formData.email!,
          name: formData.name!,
          password: formData.password ?? "",
          role: formData.role ?? "",
        });
        setOp(Operation.READ);
        setFormData({ email: "", password: "", name: "", role: "" });
        break;

      case Operation.UPDATE:
        if (!formData.id) return;
        updateUser.mutate({
          id: formData.id,
          email: formData.email!,
          name: formData.name!,
          password: formData.password ?? "",
          role: formData.role ?? "",
        });
        setOp(Operation.READ);
        setFormData({ email: "", password: "", name: "", role: "" });
        break;

      case Operation.DELETE:
        if (!formData.id) return;
        deleteUser.mutate({ id: formData.id });
        setOp(Operation.READ);
        break;
    }
  };

  return (
    <div className="p-4">
      <h1 className="mb-2 font-semibold text-lg">Liste des utilisateurs</h1>

      <button
        onClick={() => {
          setOp(Operation.CREATE);
          setFormData({ email: "", password: "", name: "" });
        }}
        className="py-1 px-2 border rounded-sm border-slate-300 bg-slate-200 hover:bg-slate-300 mb-2"
      >
        Nouveau
      </button>

      <div className="flex items-start gap-4">
        <div className="border border-slate-200 p-3 rounded-md w-80">
          <form onSubmit={handleSubmit} className="flex flex-col gap-2">
            <input
              type="text"
              placeholder="Nom"
              className="border border-slate-400 py-1 px-2 rounded-sm"
              value={formData.name ?? ""}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
            <input
              type="email"
              placeholder="Email"
              className="border border-slate-400 py-1 px-2 rounded-sm"
              value={formData.email ?? ""}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
            <input
              type="password"
              placeholder="Mot de passe"
              className="border border-slate-400 py-1 px-2 rounded-sm"
              value={formData.password ?? ""}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
            <select
              className="border border-slate-400 py-1 px-2 rounded-sm"
              value={formData.role ?? ""}
              onChange={(e) =>
                setFormData({ ...formData, role: e.target.value })
              }
            >
              <option value="">Rôle</option>
              <option value="ADMIN">ADMIN</option>
              <option value="SUPER_ADMIN">SUPER_ADMIN</option>
              <option value="USER">USER</option>
            </select>

            <button className="py-1 px-3 border rounded-sm border-slate-300 bg-slate-200 hover:bg-slate-300">
              {createUser.isPending ||
              updateUser.isPending ||
              deleteUser.isPending
                ? "Processing..."
                : "Valider"}
            </button>
          </form>
        </div>

        <div className="border border-slate-200 p-3 rounded-md w-full">
          {usersQuery.isLoading ? (
            <div>Chargement...</div>
          ) : (
            <ul>
              {usersQuery.data?.map((user) => (
                <li key={user.id} className="flex items-center gap-2 mb-1">
                  <button
                    onClick={() => {
                      setOp(Operation.DELETE);
                      setFormData(user);
                    }}
                    className="border rounded-full p-1 border-slate-300 bg-slate-200 hover:bg-slate-300"
                  >
                    <LucideTrash2 size={18} className="text-red-400" />
                  </button>

                  <button
                    onClick={() => {
                      setOp(Operation.UPDATE);
                      setFormData(user);
                    }}
                    className="border rounded-full p-1 border-slate-300 bg-slate-200 hover:bg-slate-300"
                  >
                    <Pencil size={18} className="text-purple-400" />
                  </button>

                  <span>
                    {user.name} {user.email} ({user.role})
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
