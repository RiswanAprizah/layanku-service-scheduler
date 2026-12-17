import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarCheck, CheckCircle2, Clock, MapPin, Plus, Wallet } from "lucide-react";

import { PageHeader, StatCard } from "@/components/portal-shell";
import { ServiceIcon } from "@/components/service-icon";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { CURRENT_CUSTOMER_ID, getService, isActive, totalRevenue } from "@/data/mock";
import { useBookings } from "@/data/store";
import { formatDate, formatRupiah } from "@/lib/format";

export const Route = createFileRoute("/client/")({
  head: () => ({
    meta: [
      { title: "Beranda Client — Layanku" },
      { name: "description", content: "Ringkasan pesanan dan jadwal layanan Anda di Layanku." },
      { property: "og:title", content: "Beranda Client — Layanku" },
      { property: "og:description", content: "Ringkasan pesanan dan jadwal layanan Anda." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ClientHome,
});

function ClientHome() {
  const { bookings } = useBookings();
  const mine = bookings.filter((booking) => booking.customerId === CURRENT_CUSTOMER_ID);
  const upcoming = mine
    .filter(isActive)
    .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
  const done = mine.filter((booking) => booking.status === "selesai");

  return (
    <>
      <PageHeader
        title="Halo, Dewi 👋"
        description="Ini jadwal layanan dan ringkasan pesanan Anda."
        action={
          <Button asChild size="lg">
            <Link to="/client/layanan">
              <Plus />
              Pesan layanan
            </Link>
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Pesanan aktif"
          value={String(upcoming.length)}
          hint="Menunggu atau sudah dikonfirmasi"
          icon={CalendarCheck}
        />
        <StatCard
          label="Pesanan selesai"
          value={String(done.length)}
          hint="Sejak bergabung"
          icon={CheckCircle2}
        />
        <StatCard
          label="Total belanja"
          value={formatRupiah(totalRevenue(mine))}
          hint="Dari pesanan yang selesai"
          icon={Wallet}
        />
      </div>

      <section className="mt-10">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold">Jadwal mendatang</h2>
          <Link to="/client/pesanan" className="text-sm font-semibold text-primary hover:underline">
            Lihat semua
          </Link>
        </div>

        {upcoming.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-dashed p-8 text-center text-muted-foreground">
            Belum ada jadwal. Pesan layanan pertama Anda.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {upcoming.map((booking) => {
              const service = getService(booking.serviceId);
              return (
                <li
                  key={booking.id}
                  className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-2xl border bg-card p-4 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center"
                >
                  <span className="grid size-12 place-items-center rounded-xl bg-accent text-accent-foreground">
                    {service ? <ServiceIcon name={service.icon} className="size-5" /> : null}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{service?.name ?? "Layanan"}</p>
                    <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="size-3.5" />
                        {formatDate(booking.date)}, {booking.time}
                      </span>
                      <span className="inline-flex min-w-0 items-center gap-1.5">
                        <MapPin className="size-3.5 shrink-0" />
                        <span className="truncate">{booking.address}</span>
                      </span>
                    </p>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <StatusBadge status={booking.status} />
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </>
  );
}
