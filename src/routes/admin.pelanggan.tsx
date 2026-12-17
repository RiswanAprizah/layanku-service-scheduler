import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { z } from "zod";

import { PageHeader } from "@/components/portal-shell";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { customers, totalRevenue } from "@/data/mock";
import { useBookings } from "@/data/store";
import { formatDate, formatRupiah } from "@/lib/format";

export const Route = createFileRoute("/admin/pelanggan")({
  validateSearch: z.object({ q: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Pelanggan — Layanku" },
      { name: "description", content: "Daftar pelanggan beserta jumlah pesanan dan belanjanya." },
      { property: "og:title", content: "Pelanggan — Layanku" },
      { property: "og:description", content: "Daftar pelanggan beserta jumlah pesanan." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminCustomers,
});

function AdminCustomers() {
  const { bookings } = useBookings();
  const navigate = Route.useNavigate();
  const query = Route.useSearch().q ?? "";
  const needle = query.trim().toLowerCase();
  const rows = customers.filter(
    (customer) =>
      !needle ||
      customer.name.toLowerCase().includes(needle) ||
      customer.email.toLowerCase().includes(needle) ||
      customer.city.toLowerCase().includes(needle),
  );

  return (
    <>
      <PageHeader
        title="Pelanggan"
        description="Semua pelanggan terdaftar beserta aktivitas pesanannya."
      />

      <div className="relative max-w-sm">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          aria-label="Cari pelanggan"
          placeholder="Cari nama, email, atau kota"
          className="bg-card pl-9"
          value={query}
          maxLength={80}
          onChange={(event) => {
            const value = event.target.value;
            void navigate({ to: ".", search: value ? { q: value } : {}, replace: true });
          }}
        />
      </div>

      <div className="mt-5 rounded-2xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nama</TableHead>
              <TableHead>Kontak</TableHead>
              <TableHead>Kota</TableHead>
              <TableHead>Bergabung</TableHead>
              <TableHead className="text-right">Pesanan</TableHead>
              <TableHead className="text-right">Total belanja</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="py-10 text-center text-muted-foreground">
                  Pelanggan tidak ditemukan.
                </TableCell>
              </TableRow>
            ) : (
              rows.map((customer) => {
                const theirs = bookings.filter((booking) => booking.customerId === customer.id);
                return (
                  <TableRow key={customer.id}>
                    <TableCell className="font-medium whitespace-nowrap">{customer.name}</TableCell>
                    <TableCell className="whitespace-nowrap">
                      <span className="block">{customer.email}</span>
                      <span className="block text-xs text-muted-foreground">{customer.phone}</span>
                    </TableCell>
                    <TableCell>{customer.city}</TableCell>
                    <TableCell className="whitespace-nowrap">
                      {formatDate(customer.joined)}
                    </TableCell>
                    <TableCell className="text-right">{theirs.length}</TableCell>
                    <TableCell className="text-right whitespace-nowrap">
                      {formatRupiah(totalRevenue(theirs))}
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
