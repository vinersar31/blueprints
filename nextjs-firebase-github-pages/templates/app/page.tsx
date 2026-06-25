"use client";

// Minimal protected dashboard. Everything here only renders once the visitor is
// signed in, because it is wrapped in <AuthGate>. Replace <Dashboard> with your
// app; reads and writes are scoped to the signed-in user's uid by the rules.

import { LogOut } from "lucide-react";
import AuthGate from "@/components/AuthGate";
import { useAuth } from "@/lib/auth";

function Dashboard() {
  const { user, signOutUser } = useAuth();

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-indigo-400 shadow-glow">
            <span className="text-lg font-black text-ink-950">A</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white">App</h1>
        </div>
        <button onClick={signOutUser} className="btn-ghost">
          <LogOut size={16} />
          Sign out
        </button>
      </header>

      <section className="card mt-8 animate-fade-in-up p-8">
        <p className="stat-label">Signed in as</p>
        <p className="mt-1 text-lg font-semibold text-white">
          {user?.displayName ?? user?.email}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-slate-400">
          You now have a private, Firestore-backed canvas. Replace this card with
          your app — every read and write is scoped to your account by the
          security rules.
        </p>
      </section>
    </main>
  );
}

export default function Home() {
  return (
    <AuthGate>
      <Dashboard />
    </AuthGate>
  );
}
