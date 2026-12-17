import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { Brand } from "@/components/brand";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Masuk — Layanku" },
      {
        name: "description",
        content: "Masuk ke portal demo Layanku sebagai client atau admin.",
      },
      { property: "og:title", content: "Masuk — Layanku" },
      {
        property: "og:description",
        content: "Masuk ke portal demo Layanku sebagai client atau admin.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

export function Index() {
  const navigate = useNavigate();
  const [role, setRole] = useState<"client" | "admin">("client");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void navigate({ to: role === "admin" ? "/admin" : "/client" });
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6">
        <Brand />
        <span className="rounded-full bg-highlight px-3 py-1 text-xs font-semibold text-highlight-foreground">
          Versi demo
        </span>
      </header>

      <main className="mx-auto w-full max-w-xl px-5 pt-10 pb-20 sm:pt-16">
        <h1 className="text-4xl font-bold">Masuk ke Layanku</h1>
        <p className="mt-3 text-muted-foreground">Gunakan email atau nomor HP yang terdaftar.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div className="space-y-2">
            <label htmlFor="identity" className="font-semibold">
              Email / Nomor HP
            </label>
            <input
              id="identity"
              name="identity"
              type="text"
              autoComplete="username"
              placeholder="contoh: rina@mail.id atau 081234567802"
              required
              className="h-14 w-full rounded-xl border border-input bg-card px-4 shadow-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="font-semibold">
              Kata Sandi
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Masukkan kata sandi"
              required
              aria-describedby="demo-note"
              className="h-14 w-full rounded-xl border border-input bg-card px-4 shadow-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
            />
            <p id="demo-note" className="text-sm text-muted-foreground">
              Mode demo: email atau nomor HP tidak diverifikasi dan kata sandi apa pun diterima.
            </p>
          </div>

          <fieldset>
            <legend className="mb-2 font-semibold">Masuk sebagai</legend>
            <div className="grid grid-cols-2 gap-3">
              {(["client", "admin"] as const).map((option) => (
                <label
                  key={option}
                  className="flex cursor-pointer items-center gap-2 rounded-xl border border-input bg-card px-4 py-3 has-checked:border-indigo-600 has-checked:ring-1 has-checked:ring-indigo-600"
                >
                  <input
                    type="radio"
                    name="role"
                    value={option}
                    checked={role === option}
                    onChange={() => setRole(option)}
                    className="accent-indigo-600"
                  />
                  {option === "client" ? "Client" : "Admin"}
                </label>
              ))}
            </div>
          </fieldset>

          <button
            type="submit"
            className="h-14 w-full cursor-pointer rounded-xl bg-indigo-700 px-4 text-lg font-semibold text-white shadow-sm transition-colors hover:bg-indigo-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700"
          >
            Masuk
          </button>
        </form>
      </main>
    </div>
  );
}
