import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import Icon from "@/components/Icon";
import { db } from "@/lib/db";
import { formatViews, timeAgo } from "@/lib/apps";

export const metadata: Metadata = {
  title: "إحصائيات التطبيق - تعلم مع أمولة",
};

export const dynamic = "force-dynamic";

export default async function AppAnalyticsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const app = await db.app.findFirst({
    where: { id, deletedAt: null },
  });

  if (!app) notFound();

  const stats = [
    {
      label: "إجمالي المشاهدات",
      value: formatViews(app.viewCount),
      icon: "visibility",
      color: "text-info-sky",
      glow: "bg-info-sky/10",
    },
    {
      label: "آخر استخدام",
      value: app.lastUsedAt ? timeAgo(app.lastUsedAt) : "—",
      icon: "schedule",
      color: "text-primary",
      glow: "bg-primary-container/10",
    },
    {
      label: "تاريخ النشر",
      value: app.publishedAt
        ? new Date(app.publishedAt).toLocaleDateString("ar-EG", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })
        : "غير منشور",
      icon: "event",
      color: "text-success-teal",
      glow: "bg-success-teal/10",
    },
    {
      label: "آخر تحديث",
      value: timeAgo(app.updatedAt),
      icon: "update",
      color: "text-warning-amber",
      glow: "bg-warning-amber/10",
    },
  ];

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
            <span className="text-primary font-medium">الإحصائيات</span>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 md:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-headline-lg md:text-[32px] font-bold text-on-background mb-2">
              إحصائيات التطبيق
            </h1>
            <p className="text-body-lg text-on-surface-variant">
              تتبع استخدام {app.title} من قِبل الطلاب.
            </p>
          </div>

          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-surface-container-lowest rounded-xl p-6 shadow-[0px_4px_20px_rgba(0,0,0,0.05)] border border-surface-variant flex flex-col gap-4 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300"
              >
                <div
                  className={`absolute -left-6 -top-6 w-24 h-24 rounded-full blur-xl transition-colors ${stat.glow}`}
                />
                <div className="p-3 bg-surface-container rounded-lg w-fit relative z-10">
                  <Icon name={stat.icon} className={`text-[24px] ${stat.color}`} />
                </div>
                <div className="relative z-10 mt-2">
                  <p className="text-label-sm text-on-surface-variant mb-1">{stat.label}</p>
                  <p className="text-headline-lg text-on-surface">{stat.value}</p>
                </div>
              </div>
            ))}
          </section>

          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0px_4px_20px_rgba(0,0,0,0.05)] border border-outline-variant/20">
            <h3 className="text-title-md font-bold text-on-surface mb-2">المشاهدات</h3>
            <p className="text-body-md text-on-surface-variant mb-6">
              يتم حساب كل مشاهدة عند فتح الطالب لرابط التطبيق العام.
            </p>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-label-sm text-on-surface-variant">إجمالي المشاهدات</span>
                <span className="text-title-md font-bold text-on-surface dir-ltr">
                  {app.viewCount.toLocaleString("en-US")}
                </span>
              </div>
              <div className="h-2 bg-surface-container rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full"
                  style={{ width: `${Math.min(100, app.viewCount > 0 ? 40 : 0)}%` }}
                />
              </div>
              <p className="text-label-sm text-outline">
                {app.status === "PUBLISHED"
                  ? "التطبيق منشور ومتاح للطلاب من خلال الرابط العام."
                  : "نشّر التطبيق لجعله متاحًا للطلاب وبدء جمع المشاهدات."}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
