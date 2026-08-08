"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Icon from "./Icon";

export default function LoginForm({ next }: { next?: string }) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: form.get("email"),
        password: form.get("password"),
      }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.message ?? "تعذر تسجيل الدخول");
      setLoading(false);
      return;
    }

    const nextPath = next && next.startsWith("/") ? next : "/dashboard";
    router.push(nextPath);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-6">
      <div className="space-y-2">
        <label htmlFor="email" className="block text-label-sm text-on-surface">
          البريد الإلكتروني
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-outline">
            <Icon name="mail" />
          </div>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="أدخل بريدك الإلكتروني"
            className="block w-full pr-10 pl-3 py-3 bg-surface-container-low border border-outline-variant rounded-lg text-on-surface text-body-md focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none text-right"
            dir="ltr"
          />
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <label htmlFor="password" className="block text-label-sm text-on-surface">
            كلمة المرور
          </label>
          <a href="#" className="text-label-sm text-primary hover:text-primary-container transition-colors">
            نسيت كلمة المرور؟
          </a>
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-outline">
            <Icon name="lock" />
          </div>
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            required
            placeholder="أدخل كلمة المرور"
            className="block w-full pr-10 pl-12 py-3 bg-surface-container-low border border-outline-variant rounded-lg text-on-surface text-body-md focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none text-right"
            dir="ltr"
          />
          <button
            type="button"
            aria-label="إظهار كلمة المرور"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute inset-y-0 left-0 pl-3 flex items-center text-outline hover:text-on-surface-variant transition-colors"
          >
            <Icon name={showPassword ? "visibility" : "visibility_off"} />
          </button>
        </div>
      </div>

      <div className="flex items-center">
        <input
          id="remember-me"
          name="remember-me"
          type="checkbox"
          className="h-4 w-4 text-primary focus:ring-primary border-outline rounded bg-surface-container-low cursor-pointer"
        />
        <label htmlFor="remember-me" className="mr-2 block text-body-md text-on-surface-variant cursor-pointer">
          تذكرني
        </label>
      </div>

      {error && (
        <div
          className="flex items-center gap-2 bg-error-container text-on-error-container px-4 py-3 rounded-lg text-body-md"
          role="alert"
        >
          <Icon name="error" className="text-[20px]" />
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-title-md text-on-primary bg-primary hover:bg-primary-container focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary active:scale-[0.98] transition-all duration-200 disabled:opacity-70"
      >
        {loading ? (
          <>
            <Icon name="progress_activity" className="animate-spin ml-2" />
            جاري الدخول...
          </>
        ) : (
          <>
            تسجيل الدخول
            <Icon name="login" className="mr-2" />
          </>
        )}
      </button>
    </form>
  );
}
