"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import Spinner from "@/components/Spinner";

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("sidi@email.com");
  const [password, setPassword] = useState("123456");
  const [error, setError] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    try {
      setIsSubmitting(true); // ← début de soumission
      e.preventDefault();
      // ⚡ utiliser mutateAsync
      const data = await login.mutateAsync({ email, password });
      console.log("Login réussi, données:", data);
      // redirection et toast peuvent déjà être dans onSuccess, sinon tu peux faire ici aussi
    } catch (err: any) {
      console.log("Erreur login:", err);
      setError(err.message || "Erreur lors de la connexion");
    } finally {
      setIsSubmitting(false); // ← fin de soumission
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md p-8 bg-white shadow-md rounded-lg">
        <h1 className="text-2xl font-bold mb-6 text-center">Connexion</h1>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Mot de passe"
            className="border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className={`bg-blue-400 text-white p-3 rounded hover:bg-blue-600 transition ${
              isSubmitting ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <Spinner /> Connexion...{" "}
              </span>
            ) : (
              "Se connecter"
            )}
          </button>
        </form>
        <p className="text-sm text-gray-500 mt-4 text-center">
          Pas de compte ?{" "}
          <Link href="/register" className="text-blue-500 hover:underline">
            S’inscrire
          </Link>
        </p>
        <p className="text-sm text-gray-500 mt-4 text-center">
          <Link href="/" className="text-blue-500 hover:underline">
            Page d'acceuil
          </Link>
        </p>
      </div>
    </div>
  );
}
