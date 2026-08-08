import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import AppEditor from "@/components/AppEditor";
import Icon from "@/components/Icon";
import { db } from "@/lib/db";
import { statusColor, statusDot, statusLabel } from "@/lib/apps";

export const metadata: Metadata = {
  title: "إدارة التطبيق - تعلم مع أمولة",
};

export const dynamic = "force-dynamic";

export default async function AppManagePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const app = await db.app.findFirst({
    where: { id, deletedAt: null },
  });

  if (!app) notFound();

  const publicUrl = `/app/${app.slug}`;

  return (
    <div className="min-h-screen bg-background">
      <Sidebar active="apps" />

      <main className="md:mr-[280px] pt-16 md:pt-0 min-h-screen pb-20 overflow-x-hidden">
        <div className="hidden md:flex justify-between items-center h-16 px-8 border-b border-outline-variant/20 bg-white/80 sticky top-0 z-20 backdrop-blur-sm">
          <div className="flex items-center gap-4 text-sm text-outline">
            <Link href="/apps" className="hover:text-primary transition-colors">
              التطبيقات
            </Link>
            <Icon name="chevron_left" className="text-sm" />
            <span className="text-primary font-medium truncate max-w-[280px]">
              {app.title}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-label-sm ${statusColor(app.status)}`}
            >
              <span className={`w-2 h-2 rounded-full ${statusDot(app.status)}`} />
              {statusLabel(app.status)}
            </span>
            <Link
              href={`/apps/${app.id}/settings`}
              className="p-2 text-on-surface-variant hover:bg-surface-container rounded-lg transition-colors"
              title="الإعدادات"
            >
              <Icon name="settings" />
            </Link>
            <Link
              href={`/apps/${app.id}/analytics`}
              className="p-2 text-on-surface-variant hover:bg-surface-container rounded-lg transition-colors"
              title="الإحصائيات"
            >
              <Icon name="analytics" />
            </Link>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 md:px-8 py-8">
          <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-headline-lg md:text-[32px] font-bold text-on-background mb-1">
                {app.title}
              </h1>
              <p className="text-body-lg text-on-surface-variant">
                {app.description || "بدون وصف"}
              </p>
            </div>
            <a
              href={publicUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-on-primary px-5 py-2.5 rounded-lg text-title-md hover:bg-primary-container transition-colors self-start"
            >
              <Icon name="launch" />
              عرض التطبيق العام
            </a>
          </div>

          <AppEditor app={app} />
        </div>
      </main>
    </div>
  );
}
