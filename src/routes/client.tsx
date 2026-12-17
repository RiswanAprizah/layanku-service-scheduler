import { createFileRoute, Outlet } from "@tanstack/react-router";

import { PortalShell } from "@/components/portal-shell";

export const Route = createFileRoute("/client")({
  component: Layout,
});

function Layout() {
  return (
    <PortalShell portal="client">
      <Outlet />
    </PortalShell>
  );
}
