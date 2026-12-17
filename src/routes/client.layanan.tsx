import { createFileRoute } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { PageHeader } from "@/components/portal-shell";
import { ServiceIcon } from "@/components/service-icon";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CURRENT_CUSTOMER_ID, getCustomer, services, type Service } from "@/data/mock";
import { useBookings } from "@/data/store";
import { formatDate, formatRupiah } from "@/lib/format";

export const Route = createFileRoute("/client/layanan")({
  head: () => ({
    meta: [
      { title: "Layanan — Layanku" },
      { name: "description", content: "Pilih layanan rumah dan pesan jadwal yang Anda mau." },
      { property: "og:title", content: "Layanan — Layanku" },
      { property: "og:description", content: "Pilih layanan rumah dan pesan jadwal yang Anda mau." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ServicesPage,
});

const TIMES = ["08:00", "10:00", "13:00", "15:00", "17:00"];

function ServicesPage() {
  const [selected, setSelected] = useState<Service | null>(null);

  return (
    <>
      <PageHeader
        title="Layanan"
        description="Pilih layanan, tentukan jadwal, dan kami yang datang ke rumah Anda."
      />

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <li key={service.id} className="flex flex-col rounded-2xl border bg-card p-5 shadow-soft">
            <div className="flex items-center justify-between gap-3">
              <span className="grid size-12 place-items-center rounded-xl bg-accent text-accent-foreground">
                <ServiceIcon name={service.icon} className="size-5" />
              </span>
              <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                {service.category}
              </span>
            </div>
            <h2 className="mt-4 text-lg font-bold">{service.name}</h2>
            <p className="mt-1 flex-1 text-sm text-muted-foreground">{service.description}</p>
            <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="size-3.5" />
              sekitar {service.durationMinutes} menit
            </p>
            <div className="mt-4 flex items-center justify-between gap-3 border-t pt-4">
              <p className="font-display text-xl font-bold">{formatRupiah(service.price)}</p>
              <Button onClick={() => setSelected(service)} aria-label={`Pesan ${service.name}`}>
                Pesan
              </Button>
            </div>
          </li>
        ))}
      </ul>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent>
          {selected ? (
            <BookingForm service={selected} onDone={() => setSelected(null)} />
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}

function BookingForm({ service, onDone }: { service: Service; onDone: () => void }) {
  const { addBooking } = useBookings();
  const customer = getCustomer(CURRENT_CUSTOMER_ID);
  const [date, setDate] = useState("2026-12-24");
  const [time, setTime] = useState("10:00");
  const [address, setAddress] = useState(customer?.address ?? "");
  const [notes, setNotes] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!date || !address.trim()) {
      toast.error("Lengkapi tanggal dan alamat terlebih dahulu.");
      return;
    }
    addBooking({
      customerId: CURRENT_CUSTOMER_ID,
      serviceId: service.id,
      date,
      time,
      address: address.trim(),
      notes: notes.trim(),
    });
    toast.success("Pesanan dibuat", {
      description: `${service.name} · ${formatDate(date)}, ${time}`,
    });
    onDone();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <DialogHeader>
        <DialogTitle>Pesan {service.name}</DialogTitle>
        <DialogDescription>
          {formatRupiah(service.price)} · sekitar {service.durationMinutes} menit
        </DialogDescription>
      </DialogHeader>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="booking-date">Tanggal</Label>
          <Input
            id="booking-date"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="booking-time">Jam</Label>
          <Select value={time} onValueChange={setTime}>
            <SelectTrigger id="booking-time">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TIMES.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="booking-address">Alamat</Label>
        <Input
          id="booking-address"
          value={address}
          onChange={(event) => setAddress(event.target.value)}
          maxLength={200}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="booking-notes">Catatan (opsional)</Label>
        <Textarea
          id="booking-notes"
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          maxLength={300}
          placeholder="Contoh: ada hewan peliharaan di rumah"
        />
      </div>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onDone}>
          Batal
        </Button>
        <Button type="submit">Konfirmasi pesanan</Button>
      </DialogFooter>
    </form>
  );
}
