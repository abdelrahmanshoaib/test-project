import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import LibraryGrid from "@/components/LibraryGrid";
import { db } from "@/lib/db";
import { toAppSummary } from "@/lib/apps";

export const metadata: Metadata = {
  title: "المكتبة العامة - تعلم مع أمولة",
};

export const dynamic = "force-dynamic";

export default async function LibraryPage() {
  const [apps, settings] = await Promise.all([
    db.app.findMany({
      where: { deletedAt: null, status: "PUBLISHED" },
      orderBy: { publishedAt: "desc" },
    }),
    db.setting.findMany(),
  ]);

  const settingsMap: Record<string, string> = {};
  for (const s of settings) settingsMap[s.key] = s.value;

  const platformName = settingsMap.platformName ?? "تعلم مع أمولة";
  const platformDescription =
    settingsMap.platformDescription ??
    "منصة النشر التعليمي — أنشئ تطبيقات تعليمية صغيرة وشاركها مع طلابك بسهولة.";

  const summaries = apps.map(toAppSummary);

  return (
    <div className="bg-background text-on-background min-h-screen">
      <nav className="fixed top-0 w-full z-40 bg-surface/80 backdrop-blur-md border-b border-outline-variant/30">
        <div className="flex justify-between items-center h-16 px-4 md:px-6 w-full rtl max-w-[1440px] mx-auto">
          <div className="flex items-center gap-6">
            <span className="text-headline-lg font-bold text-primary hidden md:block">
              {platformName}
            </span>
            <span className="text-headline-lg-mobile font-bold text-primary md:hidden">
              {platformName}
            </span>
            <div className="hidden md:flex gap-4">
              <Link
                href="/"
                className="text-on-surface-variant pb-1 hover:text-primary transition-colors text-title-md"
              >
                الرئيسية
              </Link>
              <Link
                href="/library"
                className="text-primary font-bold border-b-2 border-primary pb-1 hover:text-primary transition-colors text-title-md"
              >
                المكتبة العامة
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="flex items-center gap-1.5 text-primary hover:text-primary-container transition-colors text-label-sm font-medium"
            >
              <Icon name="login" className="text-[20px]" />
              دخول المعلمين
            </Link>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-12 px-4 md:px-6 max-w-[1440px] mx-auto">
        <div className="mb-8 text-center md:text-right flex flex-col md:flex-row items-center justify-between gap-6 bg-surface-container-lowest rounded-xl p-8 shadow-[0px_4px_20px_rgba(0,0,0,0.05)] border border-outline-variant/20">
          <div>
            <h1 className="text-headline-lg-mobile md:text-display-lg text-primary mb-2">
              التطبيقات التعليمية
            </h1>
            <p className="text-body-lg text-on-surface-variant">{platformDescription}</p>
          </div>
        </div>

        <LibraryGrid apps={summaries} />
      </main>
    </div>
  );
}
