import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import AppSettingsForm from "@/components/AppSettingsForm";
import Icon from "@/components/Icon";
import { db } from "@/lib/db";

export const metadata: Metadata = {
  title: "إعدادات التطبيق - تعلم مع أمولة",
};

export const dynamic = "force-dynamic";

export default async function AppSettingsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const app = await db.app.findFirst({
    where: { id, deletedAt: null },
  });

  if (!app) notFound();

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
            <Link
              href={`/apps/${app.id}`}
              className="hover:text-primary transition-colors truncate max-w-[240px]"
            >
              {app.title}
            </Link>
            <Icon name="chevron_left" className="text-sm" />
            <span className="text-primary font-medium">الإعدادات</span>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 md:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-headline-lg md:text-[32px] font-bold text-on-background mb-2">
              إعدادات التطبيق
            </h1>
            <p className="text-body-lg text-on-surface-variant">
              عدّل بيانات التطبيق ورابطه وتصنيفه.
            </p>
          </div>

          <AppSettingsForm app={app} />
        </div>
      </main>
    </div>
  );
}
