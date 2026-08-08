import Link from "next/link";
import Icon from "@/components/Icon";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 mx-auto mb-6 bg-surface-container-low rounded-full flex items-center justify-center">
          <Icon name="search_off" className="text-[40px] text-outline" />
        </div>
        <h1 className="text-headline-lg text-on-surface mb-2">
          التطبيق غير متاح
        </h1>
        <p className="text-body-lg text-on-surface-variant mb-8">
          عذرًا، هذا التطبيق غير موجود أو لم يعد متاحًا. ربما تم حذفه أو إيقاف نشره.
        </p>
        <div className="flex gap-3 justify-center">
          <Link
            href="/library"
            className="inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-lg text-title-md hover:bg-primary-container transition-colors"
          >
            <Icon name="menu_book" />
            تصفح المكتبة
          </Link>
        </div>
      </div>
    </div>
  );
}
