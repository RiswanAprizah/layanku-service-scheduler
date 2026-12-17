import { Bug, Building2, Sofa, Sparkles, Wind, Wrench, type LucideIcon } from "lucide-react";

import type { ServiceIcon as ServiceIconName } from "@/data/mock";

const ICONS: Record<ServiceIconName, LucideIcon> = {
  sparkles: Sparkles,
  wind: Wind,
  sofa: Sofa,
  wrench: Wrench,
  building: Building2,
  bug: Bug,
};

export function ServiceIcon({ name, className }: { name: ServiceIconName; className?: string }) {
  const Icon = ICONS[name];
  return <Icon className={className} aria-hidden="true" />;
}
