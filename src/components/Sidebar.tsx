"use client";

import { useState } from "react";
import Link from "next/link";
import Icon from "./Icon";

export type SidebarPage = "dashboard" | "apps" | "create";

const navItems: { key: SidebarPage; label: string; icon: string; href: string }[] = [
  { key: "dashboard", label: "لوحة التحكم", icon: "dashboard", href: "/dashboard" },
  { key: "apps", label: "التطبيقات", icon: "apps", href: "/apps" },
  { key: "create", label: "إنشاء تطبيق جديد", icon: "add", href: "/apps/new" },
];

export default function Sidebar({ active }: { active: SidebarPage }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile top header */}
      <header className="md:hidden flex items-center justify-between h-16 px-4 w-full bg-surface-container-lowest/80 backdrop-blur-md border-b border-outline-variant/30 fixed top-0 z-40">
        <div className="flex items-center gap-3">
          <button
            aria-label="القائمة"
            onClick={() => setMobileOpen(true)}
            className="p-2 text-on-surface-variant rounded-lg hover:bg-surface-container transition-colors"
          >
            <Icon name="menu" />
          </button>
          <span className="text-headline-lg-mobile font-bold text-primary">تعلم مع أمولة</span>
        </div>
        <div className="flex items-center gap-2 text-on-surface-variant">
          <button className="p-2 hover:bg-surface-container rounded-full transition-colors">
            <Icon name="notifications" />
          </button>
          <div className="w-8 h-8 rounded-full overflow-hidden bg-surface-container-high flex items-center justify-center">
            <Icon name="account_circle" className="text-[22px] text-secondary" />
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute right-0 top-0 bottom-0 w-72 bg-surface-container-lowest shadow-xl flex flex-col">
            <div className="p-5 flex items-center justify-between border-b border-surface-variant">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center text-on-primary-container">
                  <Icon name="school" className="text-[24px]" />
                </div>
                <div>
                  <h2 className="text-title-md font-bold text-primary">تعلم مع أمولة</h2>
                  <p className="text-label-sm text-on-surface-variant">منصة النشر التعليمي</p>
                </div>
              </div>
              <button
                aria-label="إغلاق"
                onClick={() => setMobileOpen(false)}
                className="p-2 text-on-surface-variant hover:bg-surface-container rounded-lg transition-colors"
              >
                <Icon name="close" />
              </button>
            </div>
            <nav className="flex-1 py-4 px-3 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-body-md ${
                    active === item.key
                      ? "text-primary bg-surface-container-low border-r-4 border-primary-container font-medium"
                      : "text-on-surface-variant hover:bg-surface-container border-r-4 border-transparent"
                  }`}
                >
                  <Icon name={item.icon} fill={active === item.key} />
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="p-4 border-t border-surface-variant">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  fetch("/api/auth/logout", { method: "POST" }).then(() => {
                    window.location.href = "/login";
                  });
                }}
                className="flex items-center gap-3 px-4 py-3 text-on-surface-variant rounded-lg hover:bg-error-ruby/10 hover:text-error-ruby transition-colors text-body-md w-full text-right"
              >
                <Icon name="logout" />
                تسجيل الخروج
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col h-full fixed right-0 top-0 w-[280px] bg-surface-container-lowest shadow-sm z-30 border-l border-outline-variant/20">
        <div className="p-6 border-b border-outline-variant/20">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary-container flex items-center justify-center text-on-primary-container shrink-0">
              <Icon name="school" className="text-[28px]" />
            </div>
            <div>
              <h1 className="text-title-md font-bold text-primary truncate">تعلم مع أمولة</h1>
              <p className="text-label-sm text-on-surface-variant truncate">منصة النشر التعليمي</p>
            </div>
          </div>
          <Link
            href="/apps/new"
            className="w-full py-3 bg-primary hover:bg-primary-container text-on-primary text-title-md rounded-lg flex items-center justify-center gap-2 transition-colors active:scale-[0.98] duration-200"
          >
            <Icon name="add" />
            إنشاء تطبيق
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-2">
          <ul className="space-y-1">
            <li>
              <Link
                href="/dashboard"
                className={`flex items-center gap-3 px-4 py-3 rounded-l-lg transition-colors text-body-md ${
                  active === "dashboard"
                    ? "text-primary bg-surface-container-low border-r-4 border-primary-container font-medium"
                    : "text-on-surface-variant hover:bg-surface-container border-r-4 border-transparent"
                }`}
              >
                <Icon name="dashboard" fill={active === "dashboard"} />
                لوحة التحكم
              </Link>
            </li>
            <li>
              <Link
                href="/apps"
                className={`flex items-center gap-3 px-4 py-3 rounded-l-lg transition-colors text-body-md ${
                  active === "apps"
                    ? "text-primary bg-surface-container-low border-r-4 border-primary-container font-medium"
                    : "text-on-surface-variant hover:bg-surface-container border-r-4 border-transparent"
                }`}
              >
                <Icon name="apps" fill={active === "apps"} />
                التطبيقات
              </Link>
            </li>
            <li>
              <Link
                href="/apps/new"
                className={`flex items-center gap-3 px-4 py-3 rounded-l-lg transition-colors text-body-md ${
                  active === "create"
                    ? "text-primary bg-surface-container-low border-r-4 border-primary-container font-medium"
                    : "text-on-surface-variant hover:bg-surface-container border-r-4 border-transparent"
                }`}
              >
                <Icon name="add_box" fill={active === "create"} />
                إنشاء تطبيق
              </Link>
            </li>
            <li>
              <Link
                href="/settings"
                className="flex items-center gap-3 px-4 py-3 text-on-surface-variant rounded-l-lg hover:bg-surface-container transition-colors text-body-md border-r-4 border-transparent"
              >
                <Icon name="settings" />
                الإعدادات
              </Link>
            </li>
          </ul>
        </nav>

        <div className="p-4 border-t border-outline-variant/20">
          <button
            onClick={() => {
              fetch("/api/auth/logout", { method: "POST" }).then(() => {
                window.location.href = "/login";
              });
            }}
            className="flex items-center gap-3 px-4 py-3 text-on-surface-variant rounded-lg hover:bg-error-ruby/10 hover:text-error-ruby transition-colors text-body-md w-full text-right"
          >
            <Icon name="logout" />
            تسجيل الخروج
          </button>
        </div>
      </aside>
    </>
  );
}
