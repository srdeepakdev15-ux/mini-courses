"use client";

import { useActionState, useState } from "react";
import { logIn, signUp, type AuthState } from "./actions";

export function AuthForm() {
  const [loginState, loginAction, loginPending] = useActionState<
    AuthState,
    FormData
  >(logIn, null);
  const [signupState, signupAction, signupPending] = useActionState<
    AuthState,
    FormData
  >(signUp, null);

  // Show feedback from whichever button was clicked last.
  const [lastUsed, setLastUsed] = useState<"login" | "signup">("login");
  const state = lastUsed === "login" ? loginState : signupState;
  const pending = loginPending || signupPending;

  return (
    <form className="flex flex-col gap-4">
      <label className="flex flex-col gap-1 text-sm font-medium">
        Email
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className="rounded-lg border border-zinc-300 px-3 py-2 font-normal focus:border-blue-700 focus:outline-none"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm font-medium">
        Password
        <input
          name="password"
          type="password"
          required
          minLength={6}
          autoComplete="current-password"
          className="rounded-lg border border-zinc-300 px-3 py-2 font-normal focus:border-blue-700 focus:outline-none"
        />
      </label>

      {state?.error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {state.error}
        </p>
      )}
      {state?.message && (
        <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">
          {state.message}
        </p>
      )}

      <div className="mt-2 flex gap-3">
        <button
          formAction={loginAction}
          onClick={() => setLastUsed("login")}
          disabled={pending}
          className="flex-1 rounded-lg bg-blue-900 px-4 py-2 font-medium text-white hover:bg-blue-800 disabled:opacity-60"
        >
          {loginPending ? "Logging in…" : "Log in"}
        </button>
        <button
          formAction={signupAction}
          onClick={() => setLastUsed("signup")}
          disabled={pending}
          className="flex-1 rounded-lg border border-blue-900 px-4 py-2 font-medium text-blue-900 hover:bg-blue-50 disabled:opacity-60"
        >
          {signupPending ? "Signing up…" : "Sign up"}
        </button>
      </div>
    </form>
  );
}
