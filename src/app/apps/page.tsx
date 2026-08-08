import type { Metadata } from "next";
import Sidebar from "@/components/Sidebar";
import AppsManager from "@/components/AppsManager";
import { db } from "@/lib/db";
import { toAppSummary } from "@/lib/apps";

export const metadata: Metadata = {
  title: "إدارة التطبيقات - تعلم مع أمولة",
};

export const dynamic = "force-dynamic";

export default async function AppsPage() {
  const apps = (await db.app.findMany({
    where: { deletedAt: null },
    orderBy: { updatedAt: "desc" },
  })).map(toAppSummary);

  return (
    <div className="min-h-screen bg-surface">
      <Sidebar active="apps" />

      <main className="md:mr-[280px] pt-16 md:pt-0 p-4 md:p-6 min-h-screen pb-24">
        <header className="mb-8">
          <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold text-on-surface mb-2">
            التطبيقات
          </h2>
          <p className="text-body-md text-on-surface-variant">
            إدارة جميع تطبيقاتك التعليمية المنشورة.
          </p>
        </header>

        <AppsManager apps={apps} />
      </main>
    </div>
  );
}
