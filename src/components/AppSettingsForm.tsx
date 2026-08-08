"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Icon from "./Icon";
import { APP_CATEGORIES } from "@/lib/apps";
import type { AppStatus } from "@/generated/prisma/client";

type AppRecord = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  status: AppStatus;
};

export default function AppSettingsForm({ app }: { app: AppRecord }) {
  const router = useRouter();
  const [title, setTitle] = useState(app.title);
  const [description, setDescription] = useState(app.description);
  const [category, setCategory] = useState(app.category);
  const [slug, setSlug] = useState(app.slug);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  async function handleSubmit() {
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch(`/api/apps/${app.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, category, slug }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message ?? "تعذر الحفظ");
      }
      setMessage({ type: "success", text: "تم حفظ الإعدادات" });
      router.refresh();
    } catch (e) {
      setMessage({
        type: "error",
        text: e instanceof Error ? e.message : "تعذر الحفظ",
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0px_4px_20px_rgba(0,0,0,0.05)] border border-outline-variant/20 space-y-5">
      <div>
        <label htmlFor="title" className="block text-label-sm text-on-surface mb-1.5">
          اسم التطبيق
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full bg-surface-bright border border-outline-variant/50 rounded-lg px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-transparent transition-all text-body-md"
        />
      </div>

      <div>
        <label htmlFor="description" className="block text-label-sm text-on-surface mb-1.5">
          وصف التطبيق
        </label>
        <textarea
          id="description"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full bg-surface-bright border border-outline-variant/50 rounded-lg px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-transparent transition-all text-body-md resize-none"
        />
      </div>

      <div>
        <label htmlFor="category" className="block text-label-sm text-on-surface mb-1.5">
          التصنيف
        </label>
        <div className="relative">
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-surface-bright border border-outline-variant/50 rounded-lg px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-transparent transition-all text-body-md appearance-none"
          >
            {APP_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <Icon
            name="expand_more"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="slug" className="block text-label-sm text-on-surface mb-1.5">
          رابط التطبيق
        </label>
        <div className="flex items-center gap-2 bg-surface-bright border border-outline-variant/50 rounded-lg px-3 py-2">
          <span className="text-outline-variant text-sm font-code dir-ltr shrink-0">
            /app/
          </span>
          <input
            id="slug"
            type="text"
            value={slug}
            onChange={(e) =>
              setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"))
            }
            className="flex-1 bg-transparent border-none p-0 text-sm font-code text-primary-container focus:ring-0 w-full dir-ltr"
          />
        </div>
        <p className="text-xs text-outline mt-2">
          تغيير الرابط قد يكسر الروابط القديمة المشاركة مع الطلاب.
        </p>
      </div>

      {message && (
        <div
          className={`flex items-center gap-2 px-4 py-3 rounded-lg text-body-md ${
            message.type === "success"
              ? "bg-success-teal/10 text-success-teal"
              : "bg-error-container text-on-error-container"
          }`}
          role="alert"
        >
          <Icon name={message.type === "success" ? "check_circle" : "error"} />
          {message.text}
        </div>
      )}

      <div className="flex justify-end gap-3 pt-2 border-t border-outline-variant/20">
        <button
          onClick={() => router.push(`/apps/${app.id}`)}
          className="px-6 py-2.5 rounded-lg border border-outline-variant text-on-surface-variant text-body-md hover:bg-surface-container transition-colors"
        >
          إلغاء
        </button>
        <button
          onClick={handleSubmit}
          disabled={saving}
          className="px-8 py-2.5 rounded-lg bg-primary text-on-primary text-title-md font-bold hover:bg-primary-container transition-colors flex items-center gap-2 disabled:opacity-60"
        >
          {saving && <Icon name="progress_activity" className="animate-spin" />}
          حفظ التغييرات
        </button>
      </div>
    </div>
  );
}
