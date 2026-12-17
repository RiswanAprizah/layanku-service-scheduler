export type BookingStatus = "menunggu" | "dikonfirmasi" | "selesai" | "dibatalkan";

export const BOOKING_STATUSES: BookingStatus[] = [
  "menunggu",
  "dikonfirmasi",
  "selesai",
  "dibatalkan",
];

export const STATUS_LABEL: Record<BookingStatus, string> = {
  menunggu: "Menunggu",
  dikonfirmasi: "Dikonfirmasi",
  selesai: "Selesai",
  dibatalkan: "Dibatalkan",
};

export function isBookingStatus(value: string): value is BookingStatus {
  return (BOOKING_STATUSES as string[]).includes(value);
}

export type ServiceIcon = "sparkles" | "wind" | "sofa" | "wrench" | "building" | "bug";

export interface Service {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  durationMinutes: number;
  icon: ServiceIcon;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  joined: string;
}

export interface Booking {
  id: string;
  customerId: string;
  serviceId: string;
  date: string;
  time: string;
  address: string;
  notes: string;
  status: BookingStatus;
}

export const services: Service[] = [
  {
    id: "s1",
    name: "Bersih Rumah Harian",
    category: "Kebersihan",
    description: "Sapu, pel, lap debu, dan rapikan seluruh ruangan hingga 100 m².",
    price: 150000,
    durationMinutes: 180,
    icon: "sparkles",
  },
  {
    id: "s2",
    name: "Servis & Cuci AC",
    category: "Elektronik",
    description: "Cuci unit indoor dan outdoor, cek freon, dan uji dingin per unit.",
    price: 95000,
    durationMinutes: 60,
    icon: "wind",
  },
  {
    id: "s3",
    name: "Cuci Sofa & Kasur",
    category: "Kebersihan",
    description: "Vakum tungau dan cuci basah sofa atau kasur sampai kering.",
    price: 220000,
    durationMinutes: 120,
    icon: "sofa",
  },
  {
    id: "s4",
    name: "Tukang Ledeng",
    category: "Perbaikan",
    description: "Perbaikan keran bocor, saluran mampet, dan pemasangan pipa ringan.",
    price: 175000,
    durationMinutes: 90,
    icon: "wrench",
  },
  {
    id: "s5",
    name: "Kebersihan Kantor",
    category: "Kebersihan",
    description: "Pembersihan ruang kerja, pantry, dan toilet untuk kantor kecil.",
    price: 450000,
    durationMinutes: 240,
    icon: "building",
  },
  {
    id: "s6",
    name: "Basmi Hama",
    category: "Perawatan",
    description: "Penyemprotan kecoa, semut, dan nyamuk dengan bahan aman keluarga.",
    price: 300000,
    durationMinutes: 90,
    icon: "bug",
  },
];

export const customers: Customer[] = [
  { id: "c1", name: "Dewi Lestari", email: "dewi.lestari@contoh.id", phone: "0812-5550-1101", city: "Makassar", address: "Jl. Pengayoman No. 12, Panakkukang", joined: "2026-03-14" },
  { id: "c2", name: "Budi Santoso", email: "budi.santoso@contoh.id", phone: "0813-5550-1102", city: "Makassar", address: "Jl. Perintis Kemerdekaan Km. 9", joined: "2026-04-02" },
  { id: "c3", name: "Siti Rahmawati", email: "siti.rahma@contoh.id", phone: "0852-5550-1103", city: "Gowa", address: "Perum Bumi Sudiang Blok C4", joined: "2026-05-21" },
  { id: "c4", name: "Andi Pratama", email: "andi.pratama@contoh.id", phone: "0821-5550-1104", city: "Makassar", address: "Jl. Boulevard No. 45, Masale", joined: "2026-06-09" },
  { id: "c5", name: "Maya Anggraini", email: "maya.anggraini@contoh.id", phone: "0811-5550-1105", city: "Maros", address: "Jl. Poros Maros No. 7", joined: "2026-07-18" },
  { id: "c6", name: "Rudi Hartono", email: "rudi.hartono@contoh.id", phone: "0857-5550-1106", city: "Makassar", address: "Jl. Hertasning Baru No. 30", joined: "2026-08-03" },
  { id: "c7", name: "Fitri Handayani", email: "fitri.handayani@contoh.id", phone: "0822-5550-1107", city: "Gowa", address: "Jl. Tun Abdul Razak No. 88", joined: "2026-09-27" },
  { id: "c8", name: "Yoga Saputra", email: "yoga.saputra@contoh.id", phone: "0819-5550-1108", city: "Makassar", address: "Jl. Cendrawasih No. 210", joined: "2026-11-05" },
];

/** The demo's signed-in client. */
export const CURRENT_CUSTOMER_ID = "c1";

export const initialBookings: Booking[] = [
  { id: "BK-1016", customerId: "c1", serviceId: "s2", date: "2026-12-22", time: "10:00", address: "Jl. Pengayoman No. 12, Panakkukang", notes: "2 unit AC di lantai atas", status: "menunggu" },
  { id: "BK-1015", customerId: "c4", serviceId: "s5", date: "2026-12-21", time: "08:00", address: "Jl. Boulevard No. 45, Masale", notes: "Kantor lantai 2", status: "menunggu" },
  { id: "BK-1014", customerId: "c8", serviceId: "s1", date: "2026-12-20", time: "13:00", address: "Jl. Cendrawasih No. 210", notes: "", status: "dikonfirmasi" },
  { id: "BK-1013", customerId: "c1", serviceId: "s1", date: "2026-12-19", time: "08:00", address: "Jl. Pengayoman No. 12, Panakkukang", notes: "Ada kucing di rumah", status: "dikonfirmasi" },
  { id: "BK-1012", customerId: "c3", serviceId: "s6", date: "2026-12-18", time: "15:00", address: "Perum Bumi Sudiang Blok C4", notes: "Fokus dapur dan gudang", status: "dikonfirmasi" },
  { id: "BK-1011", customerId: "c6", serviceId: "s4", date: "2026-12-18", time: "10:00", address: "Jl. Hertasning Baru No. 30", notes: "Keran kamar mandi bocor", status: "menunggu" },
  { id: "BK-1010", customerId: "c2", serviceId: "s3", date: "2026-12-12", time: "10:00", address: "Jl. Perintis Kemerdekaan Km. 9", notes: "Sofa 3 dudukan", status: "selesai" },
  { id: "BK-1009", customerId: "c5", serviceId: "s2", date: "2026-12-08", time: "13:00", address: "Jl. Poros Maros No. 7", notes: "", status: "selesai" },
  { id: "BK-1008", customerId: "c1", serviceId: "s3", date: "2026-12-03", time: "15:00", address: "Jl. Pengayoman No. 12, Panakkukang", notes: "Kasur ukuran queen", status: "selesai" },
  { id: "BK-1007", customerId: "c7", serviceId: "s1", date: "2026-11-28", time: "08:00", address: "Jl. Tun Abdul Razak No. 88", notes: "", status: "dibatalkan" },
  { id: "BK-1006", customerId: "c4", serviceId: "s5", date: "2026-11-22", time: "08:00", address: "Jl. Boulevard No. 45, Masale", notes: "", status: "selesai" },
  { id: "BK-1005", customerId: "c2", serviceId: "s1", date: "2026-11-15", time: "10:00", address: "Jl. Perintis Kemerdekaan Km. 9", notes: "", status: "selesai" },
  { id: "BK-1004", customerId: "c1", serviceId: "s4", date: "2026-11-09", time: "13:00", address: "Jl. Pengayoman No. 12, Panakkukang", notes: "Saluran wastafel mampet", status: "selesai" },
  { id: "BK-1003", customerId: "c6", serviceId: "s6", date: "2026-10-30", time: "15:00", address: "Jl. Hertasning Baru No. 30", notes: "", status: "selesai" },
  { id: "BK-1002", customerId: "c3", serviceId: "s2", date: "2026-10-18", time: "10:00", address: "Perum Bumi Sudiang Blok C4", notes: "", status: "dibatalkan" },
  { id: "BK-1001", customerId: "c5", serviceId: "s1", date: "2026-10-06", time: "08:00", address: "Jl. Poros Maros No. 7", notes: "", status: "selesai" },
];

export function getService(id: string): Service | undefined {
  return services.find((service) => service.id === id);
}

export function getCustomer(id: string): Customer | undefined {
  return customers.find((customer) => customer.id === id);
}

export function bookingPrice(booking: Booking): number {
  return getService(booking.serviceId)?.price ?? 0;
}

/** Money counts only once the job is done. */
export function totalRevenue(bookings: Booking[]): number {
  return bookings
    .filter((booking) => booking.status === "selesai")
    .reduce((sum, booking) => sum + bookingPrice(booking), 0);
}

export function isActive(booking: Booking): boolean {
  return booking.status === "menunggu" || booking.status === "dikonfirmasi";
}
