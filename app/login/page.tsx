import type { Metadata } from "next";
import { AuthForm } from "./auth-form";

export const metadata: Metadata = { title: "Log in · Mini Courses" };

export default function LoginPage() {
  return (
    <main className="flex flex-1 items-start justify-center bg-zinc-50 px-6 py-16 text-zinc-900">
      <div className="w-full max-w-sm rounded-xl border border-zinc-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold tracking-tight">Welcome</h1>
        <p className="mt-1 mb-6 text-sm text-zinc-600">
          Log in, or create an account with your email and a password.
        </p>
        <AuthForm />
      </div>
    </main>
  );
}
