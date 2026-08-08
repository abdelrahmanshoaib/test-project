import type { Metadata } from "next";
import Sidebar from "@/components/Sidebar";
import SettingsForm from "@/components/SettingsForm";
import { db } from "@/lib/db";

export const metadata: Metadata = {
  title: "إعدادات المنصة - تعلم مع أمولة",
};

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const settings = await db.setting.findMany();

  const map: Record<string, string> = {};
  for (const s of settings) map[s.key] = s.value;

  return (
    <div className="min-h-screen bg-background">
      <Sidebar active="dashboard" />

      <main className="md:mr-[280px] pt-16 md:pt-0 min-h-screen pb-20">
        <div className="max-w-3xl mx-auto px-4 md:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-headline-lg md:text-[32px] font-bold text-on-background mb-2">
              إعدادات المنصة
            </h1>
            <p className="text-body-lg text-on-surface-variant">
              خصّص اسم المنصة والوصف الظاهر للطلاب.
            </p>
          </div>

          <SettingsForm
            initialName={map.platformName ?? "تعلم مع أمولة"}
            initialDescription={
              map.platformDescription ??
              "منصة النشر التعليمي — أنشئ تطبيقات تعليمية صغيرة وشاركها مع طلابك بسهولة."
            }
          />
        </div>
      </main>
    </div>
  );
}
