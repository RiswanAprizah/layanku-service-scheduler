import { Link, type LinkProps } from "@tanstack/react-router";
import {
  ArrowLeftRight,
  CalendarCheck,
  ClipboardList,
  LayoutDashboard,
  LayoutGrid,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import { BrandMark } from "@/components/brand";

interface NavItem {
  to: NonNullable<LinkProps["to"]>;
  label: string;
  icon: LucideIcon;
  exact: boolean;
}

const NAV: Record<"admin" | "client", NavItem[]> = {
  admin: [
    { to: "/admin", label: "Ringkasan", icon: LayoutDashboard, exact: true },
    { to: "/admin/pesanan", label: "Pesanan", icon: ClipboardList, exact: false },
    { to: "/admin/pelanggan", label: "Pelanggan", icon: Users, exact: false },
  ],
  client: [
    { to: "/client", label: "Beranda", icon: LayoutDashboard, exact: true },
    { to: "/client/layanan", label: "Layanan", icon: LayoutGrid, exact: false },
    { to: "/client/pesanan", label: "Pesanan Saya", icon: CalendarCheck, exact: false },
  ],
};

const PROFILE = {
  admin: { name: "Rina Kusuma", role: "Admin", initials: "RK" },
  client: { name: "Dewi Lestari", role: "Client", initials: "DL" },
};

export function PortalShell({
  portal,
  children,
}: {
  portal: "admin" | "client";
  children: ReactNode;
}) {
  const profile = PROFILE[portal];

  return (
    <div className="min-h-screen bg-background md:grid md:grid-cols-[16rem_minmax(0,1fr)]">
      <aside className="bg-sidebar text-sidebar-foreground md:sticky md:top-0 md:flex md:h-screen md:flex-col">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 pt-4 md:block md:px-5 md:pt-6">
          <Link to="/" className="inline-flex min-w-0 items-center gap-2.5">
            <BrandMark className="size-9 shrink-0" />
            <span className="min-w-0">
              <span className="block truncate font-display text-lg leading-tight font-bold">
                Layanku
              </span>
              <span className="block text-xs text-sidebar-foreground/60">
                Portal {profile.role}
              </span>
            </span>
          </Link>
          <Link
            to="/"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-sidebar-border px-3 py-1.5 text-xs font-medium md:hidden"
          >
            <ArrowLeftRight className="size-3.5" />
            Ganti portal
          </Link>
        </div>

        <nav
          aria-label={`Menu ${profile.role}`}
          className="flex gap-1 overflow-x-auto px-3 py-3 md:mt-6 md:flex-col md:px-3 md:py-0"
        >
          {NAV[portal].map((item) => (
            <Link
              key={item.label}
              to={item.to}
              activeOptions={{ exact: item.exact }}
              className="inline-flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground/75 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              activeProps={{ className: "bg-sidebar-accent !text-sidebar-primary" }}
            >
              <item.icon className="size-4 shrink-0" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto hidden border-t border-sidebar-border p-4 md:block">
          <div className="flex items-center gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-sidebar-primary text-xs font-bold text-sidebar-primary-foreground">
              {profile.initials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{profile.name}</p>
              <p className="text-xs text-sidebar-foreground/60">{profile.role}</p>
            </div>
          </div>
          <Link
            to="/"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-sidebar-border px-3 py-2 text-xs font-medium text-sidebar-foreground/80 transition-colors hover:bg-sidebar-accent"
          >
            <ArrowLeftRight className="size-3.5" />
            Ganti portal
          </Link>
        </div>
      </aside>

      <main className="min-w-0 px-4 py-6 sm:px-8 sm:py-10">
        <div className="mx-auto max-w-5xl">{children}</div>
      </main>
    </div>
  );
}

export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
        <p className="mt-2 text-muted-foreground">{description}</p>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </header>
  );
}

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
}: {
  label: string;
  value: string;
  hint: string;
  icon: LucideIcon;
}) {
  return (
    <div className="rounded-2xl border bg-card p-5 shadow-soft">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
          <Icon className="size-4" />
        </span>
      </div>
      <p className="mt-3 font-display text-3xl font-bold tracking-tight">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}
