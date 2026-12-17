import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, UserRound } from "lucide-react";

import { Brand } from "@/components/brand";
import { ServiceIcon } from "@/components/service-icon";
import { customers, services } from "@/data/mock";
import { useBookings } from "@/data/store";
import { formatRupiah } from "@/lib/format";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Layanku — Booking layanan rumah" },
      {
        name: "description",
        content: "Pesan layanan rumah sebagai client atau kelola pesanan sebagai admin.",
      },
      { property: "og:title", content: "Layanku — Booking layanan rumah" },
      {
        property: "og:description",
        content: "Pesan layanan rumah sebagai client atau kelola pesanan sebagai admin.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { bookings } = useBookings();

  return (
    <div className="min-h-screen bg-background">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-6">
        <Brand />
        <span className="rounded-full bg-highlight px-3 py-1 text-xs font-semibold text-highlight-foreground">
          Versi demo
        </span>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-20">
        <section className="pt-10 pb-12 sm:pt-16">
          <p className="text-sm font-semibold tracking-widest text-primary uppercase">
            Booking layanan rumah
          </p>
          <h1 className="mt-4 max-w-3xl text-5xl leading-[1.02] font-extrabold sm:text-7xl">
            Rumah beres, <span className="text-primary">tinggal pesan.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Pilih cara masuk untuk melihat aplikasinya: memesan layanan sebagai client, atau
            mengelola pesanan dan pelanggan sebagai admin.
          </p>
        </section>

        <section className="grid gap-5 md:grid-cols-2">
          <Link
            to="/client"
            className="group flex flex-col rounded-3xl bg-primary p-7 text-primary-foreground shadow-soft transition-transform hover:-translate-y-1 sm:p-9"
          >
            <span className="grid size-12 place-items-center rounded-2xl bg-primary-foreground/15">
              <UserRound className="size-6" />
            </span>
            <h2 className="mt-8 text-3xl font-bold">Masuk sebagai Client</h2>
            <p className="mt-2 text-primary-foreground/80">
              Lihat layanan, buat pesanan, dan pantau jadwal Anda.
            </p>
            <span className="mt-8 inline-flex items-center gap-2 font-semibold">
              Buka portal client
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>

          <Link
            to="/admin"
            className="group flex flex-col rounded-3xl bg-sidebar p-7 text-sidebar-foreground shadow-soft transition-transform hover:-translate-y-1 sm:p-9"
          >
            <span className="grid size-12 place-items-center rounded-2xl bg-sidebar-primary text-sidebar-primary-foreground">
              <ShieldCheck className="size-6" />
            </span>
            <h2 className="mt-8 text-3xl font-bold">Masuk sebagai Admin</h2>
            <p className="mt-2 text-sidebar-foreground/75">
              Pantau ringkasan, ubah status pesanan, dan lihat data pelanggan.
            </p>
            <span className="mt-8 inline-flex items-center gap-2 font-semibold text-sidebar-primary">
              Buka portal admin
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </section>

        <section className="mt-14 grid gap-4 border-y py-8 sm:grid-cols-3">
          {[
            { value: services.length, label: "layanan tersedia" },
            { value: customers.length, label: "pelanggan contoh" },
            { value: bookings.length, label: "pesanan contoh" },
          ].map((item) => (
            <div key={item.label}>
              <p className="font-display text-4xl font-bold text-primary">{item.value}</p>
              <p className="text-sm text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-bold">Layanan yang bisa dipesan</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <li
                key={service.id}
                className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border bg-card p-4"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-accent text-accent-foreground">
                  <ServiceIcon name={service.icon} className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-semibold">{service.name}</p>
                  <p className="text-sm text-muted-foreground">
                    mulai {formatRupiah(service.price)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
