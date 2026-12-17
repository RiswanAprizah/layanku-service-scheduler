import { createFileRoute, Link } from "@tanstack/react-router";
import { ClipboardList, Hourglass, Users, Wallet } from "lucide-react";

import { PageHeader, StatCard } from "@/components/portal-shell";
import { StatusBadge } from "@/components/status-badge";
import { customers, getCustomer, getService, services, totalRevenue } from "@/data/mock";
import { useBookings } from "@/data/store";
import { formatDate, formatRupiah } from "@/lib/format";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [
      { title: "Ringkasan Admin — Layanku" },
      { name: "description", content: "Ringkasan pesanan, pendapatan, dan pelanggan Layanku." },
      { property: "og:title", content: "Ringkasan Admin — Layanku" },
      { property: "og:description", content: "Ringkasan pesanan, pendapatan, dan pelanggan." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminHome,
});

function AdminHome() {
  const { bookings } = useBookings();
  const waiting = bookings.filter((booking) => booking.status === "menunggu").length;
  const perService = services
    .map((service) => ({
      service,
      count: bookings.filter((booking) => booking.serviceId === service.id).length,
    }))
    .sort((a, b) => b.count - a.count);
  const max = Math.max(1, ...perService.map((row) => row.count));
  const recent = bookings.slice(0, 5);

  return (
    <>
      <PageHeader
        title="Ringkasan"
        description="Gambaran cepat kondisi pesanan dan pelanggan hari ini."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total pesanan"
          value={String(bookings.length)}
          hint="Semua status"
          icon={ClipboardList}
        />
        <StatCard
          label="Pendapatan"
          value={formatRupiah(totalRevenue(bookings))}
          hint="Dari pesanan selesai"
          icon={Wallet}
        />
        <StatCard
          label="Perlu konfirmasi"
          value={String(waiting)}
          hint="Pesanan berstatus menunggu"
          icon={Hourglass}
        />
        <StatCard
          label="Pelanggan"
          value={String(customers.length)}
          hint="Terdaftar"
          icon={Users}
        />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <section className="rounded-2xl border bg-card p-6">
          <h2 className="text-lg font-bold">Pesanan per layanan</h2>
          <ul className="mt-5 space-y-4">
            {perService.map(({ service, count }) => (
              <li key={service.id}>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="truncate font-medium">{service.name}</span>
                  <span className="shrink-0 font-semibold">{count}</span>
                </div>
                <div className="mt-1.5 h-2 rounded-full bg-muted">
                  <div
                    className="h-2 rounded-full bg-primary"
                    style={{ width: `${(count / max) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border bg-card p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-bold">Pesanan terbaru</h2>
            <Link to="/admin/pesanan" className="text-sm font-semibold text-primary hover:underline">
              Kelola pesanan
            </Link>
          </div>
          <ul className="mt-3 divide-y">
            {recent.map((booking) => (
              <li
                key={booking.id}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium">
                    {getCustomer(booking.customerId)?.name ?? "Pelanggan"}
                  </p>
                  <p className="truncate text-sm text-muted-foreground">
                    {getService(booking.serviceId)?.name ?? "Layanan"} ·{" "}
                    {formatDate(booking.date)}
                  </p>
                </div>
                <StatusBadge status={booking.status} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
