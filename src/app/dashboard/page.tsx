import type { Metadata } from "next";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import Icon from "@/components/Icon";
import { db } from "@/lib/db";
import {
  formatViews,
  gradientFor,
  iconForCategory,
  statusColor,
  statusDot,
  statusLabel,
  timeAgo,
} from "@/lib/apps";

export const metadata: Metadata = {
  title: "لوحة التحكم - تعلم مع أمولة",
};

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [apps, totalViewsAgg] = await Promise.all([
    db.app.findMany({
      where: { deletedAt: null },
      orderBy: { updatedAt: "desc" },
    }),
    db.app.aggregate({
      where: { deletedAt: null },
      _sum: { viewCount: true },
    }),
  ]);

  const totalViews = totalViewsAgg._sum.viewCount ?? 0;
  const published = apps.filter((a) => a.status === "PUBLISHED").length;
  const drafts = apps.filter((a) => a.status === "DRAFT").length;
  const recent = apps.slice(0, 3);

  const mostUsed = apps.reduce<typeof apps[number] | null>(
    (best, app) => (!best || app.viewCount > best.viewCount ? app : best),
    null
  );

  const kpis = [
    {
      label: "إجمالي التطبيقات",
      value: String(apps.length),
      icon: "apps",
      color: "text-primary",
      glow: "bg-primary-container/10 group-hover:bg-primary-container/20",
    },
    {
      label: "التطبيقات المنشورة",
      value: String(published),
      icon: "check_circle",
      color: "text-success-teal",
      glow: "bg-success-teal/10 group-hover:bg-success-teal/20",
    },
    {
      label: "المسودات",
      value: String(drafts),
      icon: "draft",
      color: "text-warning-amber",
      glow: "bg-warning-amber/10 group-hover:bg-warning-amber/20",
    },
    {
      label: "إجمالي المشاهدات",
      value: formatViews(totalViews),
      icon: "visibility",
      color: "text-info-sky",
      glow: "bg-info-sky/10 group-hover:bg-info-sky/20",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Sidebar active="dashboard" />

      <main className="flex-1 md:mr-[280px] pt-16 md:pt-0 min-h-screen pb-12">
        <header className="hidden md:flex justify-between items-center h-20 px-6 sticky top-0 bg-background/90 backdrop-blur-md z-20 border-b border-outline-variant/20">
          <div className="flex items-center gap-4 text-label-sm text-on-surface-variant">
            <span>لوحة التحكم</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container-high border border-outline-variant flex items-center justify-center">
              <Icon name="account_circle" className="text-[24px] text-secondary" />
            </div>
          </div>
        </header>

        <div className="px-4 md:px-6 max-w-[1440px] mx-auto mt-6 md:mt-8 space-y-8">
          <section className="space-y-2">
            <h2 className="text-display-lg md:text-[40px] text-on-surface leading-tight">
              مرحبًا بك في Learn With Amola 👋
            </h2>
            <p className="text-body-lg text-secondary">
              أنشئ تطبيقات تعليمية صغيرة وشاركها مع طلابك بسهولة.
            </p>
          </section>

          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {kpis.map((kpi) => (
              <div
                key={kpi.label}
                className="bg-surface-container-lowest rounded-xl p-6 shadow-[0px_4px_20px_rgba(0,0,0,0.05)] border border-surface-variant flex flex-col gap-4 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300"
              >
                <div
                  className={`absolute -left-6 -top-6 w-24 h-24 rounded-full blur-xl transition-colors ${kpi.glow}`}
                />
                <div className="p-3 bg-surface-container rounded-lg w-fit relative z-10">
                  <Icon name={kpi.icon} className={`text-[24px] ${kpi.color}`} />
                </div>
                <div className="relative z-10 mt-2">
                  <p className="text-label-sm text-on-surface-variant mb-1">{kpi.label}</p>
                  <p className="text-headline-lg text-on-surface">{kpi.value}</p>
                </div>
              </div>
            ))}
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <section className="lg:col-span-2 space-y-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-title-md font-bold text-on-surface">التطبيقات الأخيرة</h3>
                <Link
                  href="/apps"
                  className="text-label-sm text-primary hover:text-primary-container flex items-center gap-1 transition-colors"
                >
                  عرض الكل
                  <Icon name="arrow_back" className="text-[16px]" />
                </Link>
              </div>

              {recent.length === 0 ? (
                <div className="bg-surface-container-lowest p-8 rounded-xl text-center text-on-surface-variant border border-outline-variant/20">
                  <Icon name="apps" className="text-[40px] mx-auto mb-3 text-outline" />
                  <p className="text-body-lg mb-4">لا توجد تطبيقات بعد.</p>
                  <Link
                    href="/apps/new"
                    className="inline-flex items-center gap-2 bg-primary text-on-primary px-5 py-2.5 rounded-lg text-title-md hover:bg-primary-container transition-colors"
                  >
                    <Icon name="add" />
                    إنشاء أول تطبيق
                  </Link>
                </div>
              ) : (
                <div className="space-y-2">
                  {recent.map((app) => (
                    <Link
                      key={app.id}
                      href={`/apps/${app.id}`}
                      className="bg-surface-container-lowest p-4 rounded-xl shadow-[0px_4px_20px_rgba(0,0,0,0.05)] border border-surface-variant flex items-center justify-between gap-4 group hover:border-primary-container transition-colors"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div
                          className={`w-14 h-14 rounded-lg bg-gradient-to-br ${gradientFor(app.id)} text-primary flex items-center justify-center shrink-0`}
                        >
                          <Icon name={iconForCategory(app.category)} className="text-[28px]" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-title-md font-bold text-on-surface group-hover:text-primary transition-colors truncate">
                            {app.title}
                          </h4>
                          <div className="flex items-center gap-3 mt-1 text-label-sm text-on-surface-variant">
                            <span className="flex items-center gap-1">
                              <Icon name="category" className="text-[14px]" />
                              {app.category}
                            </span>
                            <span className="w-1 h-1 bg-outline-variant rounded-full" />
                            <span className="flex items-center gap-1">
                              <Icon name="visibility" className="text-[14px]" />
                              {formatViews(app.viewCount)}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-label-sm ${statusColor(app.status)}`}
                        >
                          <span className={`w-2 h-2 rounded-full ${statusDot(app.status)}`} />
                          {statusLabel(app.status)}
                        </span>
                        <span className="text-label-sm text-on-surface-variant hidden sm:block">
                          {timeAgo(app.updatedAt)}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </section>

            <aside>
              <h3 className="text-title-md font-bold text-on-surface mb-2">الأكثر استخدامًا</h3>
              <div className="bg-surface-container-lowest rounded-xl shadow-[0px_8px_30px_rgba(0,0,0,0.08)] border border-surface-variant overflow-hidden flex flex-col">
                <div className="h-48 w-full relative bg-gradient-to-br from-info-sky/30 via-primary-container/30 to-primary-fixed-dim/40">
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest to-transparent" />
                  <div className="absolute bottom-4 right-4 bg-white shadow-md p-3 rounded-xl border border-surface-variant z-10 flex items-center justify-center">
                    <Icon
                      name={mostUsed ? iconForCategory(mostUsed.category) : "apps"}
                      className="text-[32px] text-primary"
                    />
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  {mostUsed ? (
                    <>
                      <h4 className="text-title-md font-bold text-on-surface mb-2">
                        {mostUsed.title}
                      </h4>
                      <p className="text-body-md text-secondary mb-4 line-clamp-3">
                        {mostUsed.description || "تطبيق تعليمي تفاعلي."}
                      </p>
                      <div className="mt-auto grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-label-sm text-on-surface-variant">المشاهدات</p>
                          <p className="text-title-md font-bold text-on-surface mt-1">
                            {formatViews(mostUsed.viewCount)}
                          </p>
                        </div>
                        <div>
                          <p className="text-label-sm text-on-surface-variant">آخر استخدام</p>
                          <p className="text-title-md font-bold text-success-teal mt-1">
                            {timeAgo(mostUsed.lastUsedAt)}
                          </p>
                        </div>
                      </div>
                      <Link
                        href={mostUsed.status === "PUBLISHED" ? `/app/${mostUsed.slug}` : `/apps/${mostUsed.id}`}
                        className="w-full mt-5 py-2.5 px-4 bg-primary-container/10 text-primary hover:bg-primary-container hover:text-white text-title-md rounded-lg flex items-center justify-center gap-2 transition-all active:scale-[0.98] duration-200 border border-primary-container/30"
                      >
                        <Icon name="launch" />
                        فتح التطبيق
                      </Link>
                    </>
                  ) : (
                    <p className="text-body-md text-on-surface-variant">
                      لا توجد بيانات بعد. أنشئ أول تطبيق وشاركه.
                    </p>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
