"use client";

import { useUser } from "@/context/UserContext";
import React from "react";

export default function ProfilePage() {
  const { user } = useUser();
  return (
    <div className="m-3">
      <h1 className="text-center text-3xl">Profile</h1>
      <div className="p-2 border rounded-lg border-slate-400 flex flex-col justify-center mx-auto md:w-1/2 ">
        <p>Nom : {user?.name}</p>
        <p>Email : {user?.email}</p>
        <p>Rôle : {user?.role}</p>
      </div>
    </div>
  );
}
