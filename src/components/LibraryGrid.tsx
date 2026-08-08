"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import type { AppSummary } from "@/lib/apps";
import { gradientFor, iconForCategory } from "@/lib/apps";

const categories = ["الكل", "الرياضيات", "اللغة العربية", "العلوم", "لغات", "مهارات التفكير", "أخرى"];

export default function LibraryGrid({ apps }: { apps: AppSummary[] }) {
  const [category, setCategory] = useState("الكل");
  const [query, setQuery] = useState("");

  const visibleApps = useMemo(() => {
    const q = query.trim();
    return apps.filter((app) => {
      const matchesCategory = category === "الكل" || app.category === category;
      const matchesQuery =
        q === "" || app.title.includes(q) || app.description.includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [apps, category, query]);

  return (
    <>
      <div className="mb-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="w-full md:hidden relative mb-1">
          <Icon
            name="search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="بحث في المكتبة..."
            className="w-full bg-surface-container-low border border-outline-variant rounded-full py-3 pr-10 pl-4 focus:outline-none focus:ring-2 focus:ring-primary text-body-md text-on-surface"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 w-full">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-label-sm transition-colors ${
                category === c
                  ? "bg-primary-container text-on-primary-container font-bold"
                  : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container border border-outline-variant/30"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {visibleApps.length === 0 ? (
        <div className="text-center py-20 text-on-surface-variant">
          <Icon name="search_off" className="text-[48px] mx-auto mb-4 text-outline" />
          <p className="text-body-lg">لا توجد تطبيقات مطابقة.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {visibleApps.map((app) => (
            <div
              key={app.id}
              className="bg-surface-container-lowest rounded-xl shadow-[0px_4px_20px_rgba(0,0,0,0.05)] border border-outline-variant/20 overflow-hidden group hover:shadow-md transition-shadow flex flex-col"
            >
              <Link
                href={`/app/${app.slug}`}
                className={`h-40 bg-gradient-to-br ${gradientFor(app.id)} relative overflow-hidden flex items-center justify-center`}
              >
                <Icon
                  name={iconForCategory(app.category)}
                  className="text-[56px] text-primary/70 group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-2 right-2 bg-surface-container-lowest/90 backdrop-blur-sm px-2 py-1 rounded-md text-primary text-label-sm flex items-center gap-1">
                  <Icon name="category" className="text-[16px]" />
                  {app.category}
                </div>
              </Link>
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-title-md text-on-surface mb-1">{app.title}</h3>
                <p className="text-body-md text-on-surface-variant mb-4 flex-grow line-clamp-2">
                  {app.description || "تطبيق تعليمي تفاعلي."}
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-1 text-on-surface-variant text-label-sm">
                    <Icon name="visibility" className="text-[16px]" />
                    {app.viewCount.toLocaleString("en-US")}
                  </div>
                  <Link
                    href={`/app/${app.slug}`}
                    className="text-primary hover:text-primary-container text-label-sm flex items-center gap-1 transition-colors"
                  >
                    فتح التطبيق
                    <Icon name="arrow_forward" className="text-[18px]" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
