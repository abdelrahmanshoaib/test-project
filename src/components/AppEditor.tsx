"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import CodeEditor, { type CodeTabs } from "./CodeEditor";
import Icon from "./Icon";
import { statusLabel, statusColor } from "@/lib/apps";
import type { AppStatus } from "@/generated/prisma/client";

type AppRecord = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  status: AppStatus;
  html: string;
  css: string;
  js: string;
  viewCount: number;
};

export default function AppEditor({ app }: { app: AppRecord }) {
  const router = useRouter();
  const [code, setCode] = useState<CodeTabs>({
    html: app.html,
    css: app.css,
    js: app.js,
  });
  const [status, setStatus] = useState<AppStatus>(app.status);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  async function save(nextStatus: AppStatus) {
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch(`/api/apps/${app.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: nextStatus,
          html: code.html,
          css: code.css,
          js: code.js,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message ?? "تعذر الحفظ");
      }
      setStatus(nextStatus);
      setMessage({ type: "success", text: "تم الحفظ بنجاح" });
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

  const statusOptions: { key: AppStatus; label: string; icon: string }[] = [
    { key: "DRAFT", label: "مسودة", icon: "draft" },
    { key: "PUBLISHED", label: "نشر", icon: "publish" },
    { key: "PAUSED", label: "إيقاف", icon: "pause" },
  ];

  return (
    <div className="space-y-6">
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

      <div className="bg-surface-container-lowest rounded-xl p-5 shadow-[0px_4px_20px_rgba(0,0,0,0.05)] border border-outline-variant/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-label-sm font-medium ${statusColor(status)}`}
          >
            الحالة الحالية: {statusLabel(status)}
          </span>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {statusOptions.map((opt) => (
            <button
              key={opt.key}
              onClick={() => save(opt.key)}
              disabled={saving || status === opt.key}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-label-sm font-medium transition-all disabled:opacity-50 ${
                status === opt.key
                  ? "bg-primary-container/10 text-primary-container border border-primary-container/30"
                  : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high"
              }`}
            >
              <Icon name={opt.icon} className="text-[18px]" />
              {saving ? "جاري الحفظ..." : opt.label}
            </button>
          ))}
        </div>
      </div>

      <CodeEditor value={code} onChange={setCode} />
    </div>
  );
}
