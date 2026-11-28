"use client";

import { useEffect, useState } from "react";
import { LogoMark } from "@/components/Logo";
import { site } from "@/lib/site";
import { adminFetch, auth } from "./adminApi";
import { CatalogPanel } from "./CatalogPanel";
import { QuotesPanel } from "./QuotesPanel";

type Tab = "quotes" | "products" | "kits";

export function AdminApp() {
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null);
  const [tab, setTab] = useState<Tab>("quotes");

  useEffect(() => {
    if (!auth.get()) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- read sessionStorage after mount
      setLoggedIn(false);
      return;
    }
    adminFetch("/me").then(() => setLoggedIn(true), () => setLoggedIn(false));
  }, []);

  const onAuthError = () => setLoggedIn(false);

  if (loggedIn === null) return <p className="p-8 text-muted">Loading…</p>;
  if (!loggedIn) return <Login onSuccess={() => setLoggedIn(true)} />;

  return (
    <div className="min-h-screen">
      <header className="bg-ink text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3">
          <p className="flex items-center gap-2 font-display text-lg font-semibold"><LogoMark size={30} />{site.name} · Admin</p>
          <nav className="flex gap-1">
            {(["quotes", "products", "kits"] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize ${tab === t ? "bg-marigold text-ink" : "hover:bg-white/10"}`}
              >
                {t}
              </button>
            ))}
          </nav>
          <div className="flex gap-3 text-sm">
            <a href="/" target="_blank" className="underline">View site</a>
            <button onClick={() => { auth.clear(); setLoggedIn(false); }} className="underline">Log out</button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">
        {tab === "quotes" && <QuotesPanel onAuthError={onAuthError} />}
        {tab === "products" && <CatalogPanel kind="products" onAuthError={onAuthError} />}
        {tab === "kits" && <CatalogPanel kind="kits" onAuthError={onAuthError} />}
      </main>
    </div>
  );
}

function Login({ onSuccess }: { onSuccess: () => void }) {
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    auth.set(String(f.get("username")), String(f.get("password")));
    setBusy(true);
    try {
      await adminFetch("/me");
      onSuccess();
    } catch {
      setError("Wrong username or password.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center px-4">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-sm">
        <LogoMark size={44} />
        <h1 className="mt-3 font-display text-2xl font-semibold">{site.name} admin</h1>
        <label className="label mt-6" htmlFor="username">Username</label>
        <input id="username" name="username" className="field" autoComplete="username" required />
        <label className="label mt-4" htmlFor="password">Password</label>
        <input id="password" name="password" type="password" className="field" autoComplete="current-password" required />
        {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
        <button className="btn-primary mt-6 w-full" disabled={busy}>{busy ? "Checking…" : "Log in"}</button>
      </form>
    </div>
  );
}
