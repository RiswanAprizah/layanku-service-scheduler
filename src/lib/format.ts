const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

/** "2026-12-20" -> "20 Des 2026". Written by hand so server and browser print the same text. */
export function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-");
  const monthName = MONTHS[Number(month) - 1] ?? "";
  return `${Number(day)} ${monthName} ${year ?? ""}`.trim();
}

/** 150000 -> "Rp 150.000" */
export function formatRupiah(amount: number): string {
  return `Rp ${String(Math.round(amount)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
}
