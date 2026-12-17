import { createFileRoute, Outlet } from "@tanstack/react-router";

import { PortalShell } from "@/components/portal-shell";

export const Route = createFileRoute("/admin")({
  component: Layout,
});

function Layout() {
  return (
    <PortalShell portal="admin">
      <Outlet />
    </PortalShell>
  );
}
