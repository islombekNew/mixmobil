"use client";

import { signOutAction } from "@/app/login/actions";

export function LogoutButton() {
  return (
    <form action={signOutAction}>
      <button
        type="submit"
        className="w-full rounded-lg border border-white/10 px-3 py-2 text-sm text-gray-400 transition hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-300"
      >
        Chiqish
      </button>
    </form>
  );
}