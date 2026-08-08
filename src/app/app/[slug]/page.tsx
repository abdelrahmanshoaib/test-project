import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Icon from "@/components/Icon";
import ViewTracker from "@/components/ViewTracker";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const app = await db.app.findFirst({
    where: { slug, deletedAt: null, status: "PUBLISHED" },
    select: { title: true, description: true },
  });

  if (!app) return { title: "التطبيق غير متاح - تعلم مع أمولة" };

  return {
    title: `${app.title} - تعلم مع أمولة`,
    description: app.description || `تطبيق تعليمي تفاعلي: ${app.title}`,
  };
}

function buildDocument(html: string, css: string, js: string): string {
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>${css}</style>
</head>
<body>${html}<script>${js}</script></body>
</html>`;
}

export default async function PublicAppPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const app = await db.app.findFirst({
    where: { slug, deletedAt: null, status: "PUBLISHED" },
  });

  if (!app) notFound();

  const srcDoc = buildDocument(app.html, app.css, app.js);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <ViewTracker slug={app.slug} />
      <header className="flex items-center justify-between h-14 px-4 md:px-6 border-b border-outline-variant/30 bg-surface/80 backdrop-blur-md sticky top-0 z-30">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/library"
            className="p-2 text-on-surface-variant hover:bg-surface-container rounded-lg transition-colors shrink-0"
            aria-label="العودة للمكتبة"
          >
            <Icon name="arrow_right_alt" className="rotate-180" />
          </Link>
          <div className="min-w-0">
            <h1 className="text-title-md font-bold text-on-surface truncate">
              {app.title}
            </h1>
            <p className="text-label-sm text-on-surface-variant truncate">
              {app.category}
            </p>
          </div>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1.5 text-label-sm text-success-teal">
          <span className="w-2 h-2 rounded-full bg-success-teal animate-pulse" />
          تطبيق تعليمي تفاعلي
        </span>
      </header>

      <main className="flex-1 p-3 md:p-6">
        <div className="mx-auto max-w-5xl h-[calc(100vh-14rem)] md:h-[calc(100vh-12rem)] rounded-xl overflow-hidden border border-outline-variant/40 bg-white shadow-[0px_8px_30px_rgba(0,0,0,0.06)]">
          <iframe
            title={app.title}
            srcDoc={srcDoc}
            sandbox="allow-scripts allow-forms allow-modals allow-popups"
            className="w-full h-full border-0"
          />
        </div>
      </main>

      <footer className="text-center py-4 text-label-sm text-on-surface-variant">
        صُنع عبر منصة{" "}
        <Link href="/" className="text-primary hover:text-primary-container transition-colors">
          تعلم مع أمولة
        </Link>
      </footer>
    </div>
  );
}
