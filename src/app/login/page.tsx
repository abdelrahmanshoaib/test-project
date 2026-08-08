import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "تسجيل الدخول - تعلم مع أمولة",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <main className="bg-background min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-surface-container-lowest rounded-xl shadow-[0px_4px_20px_rgba(0,0,0,0.05)] border border-outline-variant/30 p-8 flex flex-col items-center">
        <div className="flex flex-col items-center mb-8 text-center space-y-4 w-full">
          <div className="w-16 h-16 bg-primary-container text-on-primary-container rounded-full flex items-center justify-center mb-2 shadow-sm">
            <Icon name="school" className="text-[32px]" />
          </div>
          <h1 className="text-headline-lg text-primary">تعلم مع أمولة</h1>
          <p className="text-body-lg text-on-surface-variant">مرحبًا بك مجددًا</p>
        </div>

        <LoginForm next={next} />

        <div className="mt-8 text-center text-body-md text-on-surface-variant">
          ليس لديك حساب؟{" "}
          <Link href="#" className="text-primary font-medium hover:underline transition-all">
            إنشاء حساب جديد
          </Link>
        </div>
      </div>
    </main>
  );
}
