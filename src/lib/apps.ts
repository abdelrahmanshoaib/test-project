import type { AppStatus } from "@/generated/prisma/client";

export const statusLabels: Record<AppStatus, string> = {
  DRAFT: "مسودة",
  PUBLISHED: "منشور",
  PAUSED: "متوقف",
};

export function statusLabel(status: AppStatus): string {
  return statusLabels[status];
}

export function statusColor(status: AppStatus): string {
  switch (status) {
    case "PUBLISHED":
      return "text-success-teal";
    case "PAUSED":
      return "text-warning-amber";
    default:
      return "text-on-surface-variant";
  }
}

export function statusDot(status: AppStatus): string {
  switch (status) {
    case "PUBLISHED":
      return "bg-success-teal animate-pulse";
    case "PAUSED":
      return "bg-warning-amber";
    default:
      return "bg-outline";
  }
}

const CATEGORY_ICONS: Record<string, string> = {
  "قرآن وتعليم إسلامي": "menu_book",
  "لغة عربية": "menu_book",
  "اللغة العربية": "menu_book",
  "رياضيات": "calculate",
  "الرياضيات": "calculate",
  "علوم": "science",
  "لغات": "language",
  "تاريخ": "history_edu",
  "مهارات التفكير": "psychology",
  "أخرى": "apps",
};

export function iconForCategory(category: string): string {
  return CATEGORY_ICONS[category.trim()] ?? "apps";
}

const GRADIENTS = [
  "from-primary-container/30 to-primary-fixed-dim/30",
  "from-info-sky/30 to-deep-navy/30",
  "from-warning-amber/30 to-success-teal/30",
  "from-surface-container-high to-secondary-fixed-dim/60",
  "from-secondary-container to-primary-container/40",
  "from-tertiary-container/30 to-warning-amber/30",
  "from-surface-container-highest to-surface-dim",
  "from-tertiary-container/30 to-primary-container/30",
];

export function gradientFor(id: string): string {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  }
  return GRADIENTS[hash % GRADIENTS.length];
}

export function formatViews(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

export function timeAgo(date: Date | null): string {
  if (!date) return "—";
  const diff = Date.now() - date.getTime();
  const minutes = Math.floor(diff / 60_000);
  if (minutes < 1) return "الآن";
  if (minutes < 60) return `منذ ${minutes} دقيقة`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `منذ ${hours} ساعة`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `منذ ${days} يوم`;
  const months = Math.floor(days / 30);
  if (months < 12) return `منذ ${months} شهر`;
  return `منذ ${Math.floor(months / 12)} سنة`;
}

export const APP_CATEGORIES = [
  "قرآن وتعليم إسلامي",
  "اللغة العربية",
  "الرياضيات",
  "العلوم",
  "لغات",
  "التاريخ",
  "مهارات التفكير",
  "أخرى",
];

export type AppSummary = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  status: AppStatus;
  viewCount: number;
  createdAt: string;
  updatedAt: string;
};

export function toAppSummary(
  app: {
    id: string;
    slug: string;
    title: string;
    description: string;
    category: string;
    status: AppStatus;
    viewCount: number;
    createdAt: Date;
    updatedAt: Date;
  }
): AppSummary {
  return {
    id: app.id,
    slug: app.slug,
    title: app.title,
    description: app.description,
    category: app.category,
    status: app.status,
    viewCount: app.viewCount,
    createdAt: app.createdAt.toISOString(),
    updatedAt: app.updatedAt.toISOString(),
  };
}
