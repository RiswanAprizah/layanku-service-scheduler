import { STATUS_LABEL, type BookingStatus } from "@/data/mock";
import { cn } from "@/lib/utils";

const STYLE: Record<BookingStatus, string> = {
  menunggu: "bg-warning/15 text-warning",
  dikonfirmasi: "bg-info/15 text-info",
  selesai: "bg-success/15 text-success",
  dibatalkan: "bg-destructive/10 text-destructive",
};

export function StatusBadge({ status }: { status: BookingStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap",
        STYLE[status],
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {STATUS_LABEL[status]}
    </span>
  );
}
