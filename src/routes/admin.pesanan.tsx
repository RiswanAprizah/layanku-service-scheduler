import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { z } from "zod";

import { PageHeader } from "@/components/portal-shell";
import { StatusBadge } from "@/components/status-badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  BOOKING_STATUSES,
  STATUS_LABEL,
  getCustomer,
  getService,
  isBookingStatus,
} from "@/data/mock";
import { useBookings } from "@/data/store";
import { formatDate, formatRupiah } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/pesanan")({
  validateSearch: z.object({ status: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Kelola Pesanan — Layanku" },
      { name: "description", content: "Lihat semua pesanan dan ubah statusnya." },
      { property: "og:title", content: "Kelola Pesanan — Layanku" },
      { property: "og:description", content: "Lihat semua pesanan dan ubah statusnya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminBookings,
});

function AdminBookings() {
  const { bookings, setStatus } = useBookings();
  const search = Route.useSearch();
  const filter = search.status && isBookingStatus(search.status) ? search.status : null;
  const rows = filter ? bookings.filter((booking) => booking.status === filter) : bookings;

  const tabClass = (active: boolean) =>
    cn(
      "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
      active
        ? "border-primary bg-primary text-primary-foreground"
        : "bg-card text-muted-foreground hover:text-foreground",
    );

  return (
    <>
      <PageHeader
        title="Pesanan"
        description="Konfirmasi, selesaikan, atau batalkan pesanan pelanggan."
      />

      <nav aria-label="Saring status" className="flex gap-2 overflow-x-auto pb-1">
        <Link to="/admin/pesanan" search={{}} className={tabClass(filter === null)}>
          Semua
          <span className="text-xs opacity-70">{bookings.length}</span>
        </Link>
        {BOOKING_STATUSES.map((status) => (
          <Link
            key={status}
            to="/admin/pesanan"
            search={{ status }}
            className={tabClass(filter === status)}
          >
            {STATUS_LABEL[status]}
            <span className="text-xs opacity-70">
              {bookings.filter((booking) => booking.status === status).length}
            </span>
          </Link>
        ))}
      </nav>

      <div className="mt-5 rounded-2xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Kode</TableHead>
              <TableHead>Pelanggan</TableHead>
              <TableHead>Layanan</TableHead>
              <TableHead>Jadwal</TableHead>
              <TableHead className="text-right">Harga</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Ubah status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="py-10 text-center text-muted-foreground">
                  Tidak ada pesanan dengan status ini.
                </TableCell>
              </TableRow>
            ) : (
              rows.map((booking) => {
                const service = getService(booking.serviceId);
                return (
                  <TableRow key={booking.id}>
                    <TableCell className="font-medium whitespace-nowrap">{booking.id}</TableCell>
                    <TableCell className="whitespace-nowrap">
                      {getCustomer(booking.customerId)?.name ?? "Pelanggan"}
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      {service?.name ?? "Layanan"}
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      {formatDate(booking.date)}, {booking.time}
                    </TableCell>
                    <TableCell className="text-right whitespace-nowrap">
                      {formatRupiah(service?.price ?? 0)}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={booking.status} />
                    </TableCell>
                    <TableCell>
                      <Select
                        value={booking.status}
                        onValueChange={(value) => {
                          if (!isBookingStatus(value)) return;
                          setStatus(booking.id, value);
                          toast.success(`${booking.id} diubah menjadi ${STATUS_LABEL[value]}`);
                        }}
                      >
                        <SelectTrigger
                          className="h-9 w-40"
                          aria-label={`Ubah status ${booking.id}`}
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {BOOKING_STATUSES.map((status) => (
                            <SelectItem key={status} value={status}>
                              {STATUS_LABEL[status]}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
    </>
  );
}
