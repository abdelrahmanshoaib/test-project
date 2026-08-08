import type { Metadata } from "next";
import Sidebar from "@/components/Sidebar";
import CreateAppForm from "@/components/CreateAppForm";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "إنشاء تطبيق جديد - تعلم مع أمولة",
};

export default function CreateAppPage() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar active="create" />

      <main className="md:mr-[280px] pt-16 md:pt-0 min-h-screen pb-20 overflow-x-hidden">
        <div className="hidden md:flex justify-between items-center h-16 px-8 border-b border-outline-variant/20 bg-white/80 sticky top-0 z-20 backdrop-blur-sm">
          <div className="flex items-center gap-4 text-sm text-outline">
            <span>التطبيقات</span>
            <Icon name="chevron_left" className="text-sm" />
            <span className="text-primary font-medium">إنشاء تطبيق جديد</span>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 md:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-headline-lg md:text-[32px] font-bold text-on-background mb-2">
              إنشاء تطبيق جديد
            </h1>
            <p className="text-body-lg text-on-surface-variant">
              حوّل فكرتك التعليمية إلى تطبيق جاهز للمشاركة.
            </p>
          </div>

          <CreateAppForm />
        </div>
      </main>
    </div>
  );
}
