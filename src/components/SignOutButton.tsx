"use client";

import { signOut } from "next-auth/react";

export default function SignOutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/" })}
      className="text-sm font-semibold text-neutral-500 hover:text-tiktok-pink dark:text-neutral-400"
    >
      Sair
    </button>
  );
}
