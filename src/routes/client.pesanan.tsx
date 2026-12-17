import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, MapPin, StickyNote } from "lucide-react";
import { toast } from "sonner";

import { PageHeader } from "@/components/portal-shell";
import { ServiceIcon } from "@/components/service-icon";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { CURRENT_CUSTOMER_ID, getService, isActive, type Booking } from "@/data/mock";
import { useBookings } from "@/data/store";
import { formatDate, formatRupiah } from "@/lib/format";

export const Route = createFileRoute("/client/pesanan")({
  head: () => ({
    meta: [
      { title: "Pesanan Saya — Layanku" },
      { name: "description", content: "Daftar pesanan aktif dan riwayat layanan Anda." },
      { property: "og:title", content: "Pesanan Saya — Layanku" },
      { property: "og:description", content: "Daftar pesanan aktif dan riwayat layanan Anda." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MyBookings,
});

function MyBookings() {
  const { bookings, setStatus } = useBookings();
  const mine = bookings.filter((booking) => booking.customerId === CURRENT_CUSTOMER_ID);
  const active = mine.filter(isActive);
  const history = mine.filter((booking) => !isActive(booking));

  function cancel(booking: Booking) {
    setStatus(booking.id, "dibatalkan");
    toast("Pesanan dibatalkan", { description: booking.id });
  }

  return (
    <>
      <PageHeader
        title="Pesanan Saya"
        description="Pantau pesanan yang berjalan dan lihat riwayat layanan."
        action={
          <Button asChild variant="outline">
            <Link to="/client/layanan">Pesan lagi</Link>
          </Button>
        }
      />

      <BookingSection
        title="Aktif"
        empty="Tidak ada pesanan aktif."
        bookings={active}
        onCancel={cancel}
      />
      <div className="mt-10">
        <BookingSection title="Riwayat" empty="Belum ada riwayat." bookings={history} />
      </div>
    </>
  );
}

function BookingSection({
  title,
  empty,
  bookings,
  onCancel,
}: {
  title: string;
  empty: string;
  bookings: Booking[];
  onCancel?: (booking: Booking) => void;
}) {
  return (
    <section aria-label={title}>
      <h2 className="text-xl font-bold">
        {title} <span className="text-muted-foreground">({bookings.length})</span>
      </h2>
      {bookings.length === 0 ? (
        <p className="mt-4 rounded-2xl border border-dashed p-8 text-center text-muted-foreground">
          {empty}
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {bookings.map((booking) => {
            const service = getService(booking.serviceId);
            return (
              <li key={booking.id} className="rounded-2xl border bg-card p-5">
                <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 sm:grid-cols-[auto_minmax(0,1fr)_auto]">
                  <span className="grid size-12 place-items-center rounded-xl bg-accent text-accent-foreground">
                    {service ? <ServiceIcon name={service.icon} className="size-5" /> : null}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-muted-foreground">{booking.id}</p>
                    <p className="truncate text-lg font-semibold">{service?.name ?? "Layanan"}</p>
                  </div>
                  <div className="col-span-2 flex items-center justify-between gap-3 sm:col-span-1 sm:flex-col sm:items-end">
                    <StatusBadge status={booking.status} />
                    <p className="font-display font-bold">{formatRupiah(service?.price ?? 0)}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t pt-4 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="size-3.5" />
                    {formatDate(booking.date)}, {booking.time}
                  </span>
                  <span className="inline-flex min-w-0 items-center gap-1.5">
                    <MapPin className="size-3.5 shrink-0" />
                    <span className="truncate">{booking.address}</span>
                  </span>
                  {booking.notes ? (
                    <span className="inline-flex min-w-0 items-center gap-1.5">
                      <StickyNote className="size-3.5 shrink-0" />
                      <span className="truncate">{booking.notes}</span>
                    </span>
                  ) : null}
                </div>
                {onCancel && booking.status === "menunggu" ? (
                  <div className="mt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onCancel(booking)}
                      aria-label={`Batalkan pesanan ${booking.id}`}
                    >
                      Batalkan pesanan
                    </Button>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
