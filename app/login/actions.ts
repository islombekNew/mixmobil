"use server";

import { signIn, signOut } from "@/lib/auth";
import { AuthError } from "next-auth";

export type LoginResult = {
  error?: string;
};

export async function loginAction(
  _prevState: LoginResult,
  formData: FormData
): Promise<LoginResult> {
  const login = formData.get("login");
  const password = formData.get("password");

  if (!login || !password) {
    return { error: "Login va parolni kiriting" };
  }

  try {
    await signIn("credentials", {
      login,
      password,
      redirectTo: "/dashboard",
    });
    return {};
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: "Login yoki parol noto'g'ri" };
    }
    throw error;
  }
}

export async function signOutAction() {
  await signOut({ redirectTo: "/login" });
}