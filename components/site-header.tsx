import { io } from "next/cache";
import Link from "next/link";
import { Suspense } from "react";
import { logOut } from "@/app/login/actions";
import { createSupabaseServerClient } from "@/lib/supabase-server";

// Reads the auth cookies, so it renders per request inside <Suspense>.
async function UserMenu() {
  // getClaims() checks token expiry with Date.now(), so this must run at
  // request time, never during prerendering.
  await io();
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.auth.getClaims();
  const email = data?.claims?.email as string | undefined;

  if (!data?.claims) {
    return (
      <Link
        href="/login"
        className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-blue-900 hover:bg-blue-50"
      >
        Log in
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="text-blue-100">
        Logged in as <span className="font-medium text-white">{email}</span>
      </span>
      <form action={logOut}>
        <button className="rounded-lg border border-white/40 px-3 py-1.5 font-medium text-white hover:bg-white/10">
          Log out
        </button>
      </form>
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="bg-blue-900 text-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-8">
        <div>
          <Link href="/" className="text-3xl font-bold tracking-tight">
            Mini Courses
          </Link>
          <p className="mt-2 text-blue-100">
            Short, focused lessons to level up your skills.
          </p>
        </div>
        <Suspense fallback={<div className="h-9" />}>
          <UserMenu />
        </Suspense>
      </div>
    </header>
  );
}
