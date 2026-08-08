"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import type { AppSummary } from "@/lib/apps";
import {
  gradientFor,
  iconForCategory,
  statusColor,
  statusDot,
  statusLabel,
  formatViews,
  timeAgo,
} from "@/lib/apps";
import type { AppStatus } from "@/generated/prisma/client";

type Filter = "الكل" | "منشور" | "متوقف" | "مسودة";

const filters: { key: Filter; value: AppStatus | null }[] = [
  { key: "الكل", value: null },
  { key: "منشور", value: "PUBLISHED" },
  { key: "متوقف", value: "PAUSED" },
  { key: "مسودة", value: "DRAFT" },
];

export default function AppsManager({ apps }: { apps: AppSummary[] }) {
  const [filter, setFilter] = useState<Filter>("الكل");
  const [query, setQuery] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleApps = useMemo(() => {
    const activeFilter = filters.find((f) => f.key === filter)?.value ?? null;
    const q = query.trim();
    return apps.filter((app) => {
      const matchesFilter = activeFilter === null || app.status === activeFilter;
      const matchesQuery =
        q === "" || app.title.includes(q) || app.category.includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [apps, filter, query]);

  async function copyLink(app: AppSummary) {
    const url = `${window.location.origin}/app/${app.slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(app.id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      setError("تعذر نسخ الرابط");
    }
  }

  async function confirmDelete() {
    if (!deleteId) return;
    setDeleting(true);
    setError(null);
    try {
      const res = await fetch(`/api/apps/${deleteId}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message ?? "تعذر حذف التطبيق");
      }
      setDeleteId(null);
      window.location.reload();
    } catch (e) {
      setError(e instanceof Error ? e.message : "تعذر حذف التطبيق");
      setDeleting(false);
    }
  }

  return (
    <>
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 mb-8 bg-surface-container-lowest p-4 rounded-2xl shadow-[0px_4px_20px_rgba(0,0,0,0.02)] border border-outline-variant/20">
        <div className="flex gap-2 bg-surface-container-low p-1.5 rounded-xl w-full md:w-auto overflow-x-auto">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-6 py-2.5 rounded-lg text-label-sm font-medium whitespace-nowrap transition-all ${
                filter === f.key
                  ? "bg-surface-container-lowest shadow-sm text-primary"
                  : "text-on-surface-variant hover:bg-surface-container"
              }`}
            >
              {f.key}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full xl:w-auto">
          <div className="relative w-full sm:w-72">
            <Icon
              name="search"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant/70 text-[20px]"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="البحث في التطبيقات..."
              className="w-full bg-surface border border-outline-variant/40 rounded-xl pr-12 pl-4 py-3 focus:ring-2 focus:ring-primary-container/50 focus:border-primary-container focus:outline-none text-body-md text-on-surface transition-all placeholder:text-on-surface-variant/50"
            />
          </div>
        </div>
      </div>

      {error && (
        <div
          className="mb-6 flex items-center gap-2 bg-error-container text-on-error-container px-4 py-3 rounded-lg text-body-md"
          role="alert"
        >
          <Icon name="error" className="text-[20px]" />
          {error}
        </div>
      )}

      {visibleApps.length === 0 ? (
        <div className="text-center py-20 text-on-surface-variant">
          <Icon name="search_off" className="text-[48px] mx-auto mb-4 text-outline" />
          <p className="text-body-lg">لا توجد تطبيقات مطابقة.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {visibleApps.map((app) => {
            const gradient = gradientFor(app.id);
            const icon = iconForCategory(app.category);
            return (
              <article
                key={app.id}
                className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0px_4px_20px_rgba(0,0,0,0.05)] border border-outline-variant/30 flex flex-col group hover:-translate-y-1 hover:shadow-[0px_8px_30px_rgba(0,0,0,0.08)] transition-all duration-300"
              >
                <Link
                  href={`/apps/${app.id}`}
                  className={`relative h-48 bg-gradient-to-br ${gradient} overflow-hidden flex items-center justify-center`}
                >
                  <Icon
                    name={icon}
                    className="text-[72px] text-primary/70 group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div
                    className={`absolute top-4 right-4 bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1.5 rounded-lg text-label-sm text-[12px] font-medium flex items-center gap-1.5 shadow-sm ${statusColor(app.status)}`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${statusDot(app.status)}`}
                    />
                    {statusLabel(app.status)}
                  </div>
                </Link>

                <div className="p-5 flex-1 flex flex-col">
                  <Link href={`/apps/${app.id}`}>
                    <h3 className="text-[18px] text-on-surface font-semibold mb-1 group-hover:text-primary transition-colors">
                      {app.title}
                    </h3>
                  </Link>
                  <p className="text-[14px] text-on-surface-variant mb-6 flex items-center gap-1.5">
                    <Icon name="menu_book" className="text-[16px]" />
                    {app.category}
                  </p>

                  <div className="flex justify-between items-center mt-auto pt-4 border-t border-surface-variant">
                    <div
                      className={`flex items-center gap-1.5 text-secondary ${app.status === "PAUSED" ? "opacity-50" : ""}`}
                      title="المشاهدات"
                    >
                      <Icon name="visibility" className="text-[18px]" />
                      <span className="text-label-sm text-[13px] font-medium">
                        {formatViews(app.viewCount)}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-secondary" title="آخر تحديث">
                      <Icon name="update" className="text-[18px]" />
                      <span className="text-label-sm text-[13px] font-medium">
                        {timeAgo(new Date(app.updatedAt))}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-surface-bright px-3 py-2.5 flex justify-between items-center border-t border-surface-variant">
                  <div className="flex gap-1">
                    <Link
                      href={`/apps/${app.id}`}
                      className="text-on-surface-variant hover:text-primary hover:bg-primary-container/10 p-2 rounded-lg transition-all"
                      title="تعديل"
                    >
                      <Icon name="edit" className="text-[20px]" />
                    </Link>
                    <Link
                      href={`/apps/${app.id}/settings`}
                      className="text-on-surface-variant hover:text-primary hover:bg-primary-container/10 p-2 rounded-lg transition-all"
                      title="الإعدادات"
                    >
                      <Icon name="settings" className="text-[20px]" />
                    </Link>
                    <button
                      onClick={() => copyLink(app)}
                      className="text-on-surface-variant hover:text-primary hover:bg-primary-container/10 p-2 rounded-lg transition-all"
                      title="نسخ الرابط"
                    >
                      <Icon
                        name={copiedId === app.id ? "check" : "link"}
                        className="text-[20px]"
                      />
                    </button>
                  </div>
                  <button
                    onClick={() => setDeleteId(app.id)}
                    className="text-error-ruby hover:bg-error-ruby/10 p-2 rounded-lg transition-all"
                    title="حذف"
                  >
                    <Icon name="delete_outline" className="text-[20px]" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => !deleting && setDeleteId(null)}
          />
          <div className="relative bg-surface-container-lowest rounded-2xl p-6 w-full max-w-sm shadow-2xl border border-outline-variant/30">
            <div className="flex items-start gap-4 mb-4">
              <div className="p-3 bg-error-container rounded-full text-on-error-container shrink-0">
                <Icon name="delete" className="text-[24px]" />
              </div>
              <div>
                <h3 className="text-title-md font-bold text-on-surface">
                  حذف التطبيق
                </h3>
                <p className="text-body-md text-on-surface-variant mt-1">
                  هل أنت متأكد؟ سيتم حذف التطبيق نهائيًا ولا يمكن التراجع.
                </p>
              </div>
            </div>
            <div className="flex gap-3 justify-end mt-6">
              <button
                onClick={() => setDeleteId(null)}
                disabled={deleting}
                className="px-4 py-2.5 rounded-lg border border-outline-variant text-on-surface-variant text-body-md hover:bg-surface-container transition-colors"
              >
                إلغاء
              </button>
              <button
                onClick={confirmDelete}
                disabled={deleting}
                className="px-4 py-2.5 rounded-lg bg-error-ruby text-white text-body-md hover:bg-error transition-colors disabled:opacity-60 flex items-center gap-2"
              >
                {deleting && <Icon name="progress_activity" className="animate-spin" />}
                حذف
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
