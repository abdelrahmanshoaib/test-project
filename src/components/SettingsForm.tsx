"use client";

import { useState } from "react";
import Icon from "./Icon";

export default function SettingsForm({
  initialName,
  initialDescription,
}: {
  initialName: string;
  initialDescription: string;
}) {
  const [name, setName] = useState(initialName);
  const [description, setDescription] = useState(initialDescription);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  async function handleSubmit() {
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          platformName: name,
          platformDescription: description,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message ?? "تعذر الحفظ");
      }
      setMessage({ type: "success", text: "تم حفظ الإعدادات" });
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
        <label htmlFor="name" className="block text-label-sm text-on-surface mb-1.5">
          اسم المنصة
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-surface-bright border border-outline-variant/50 rounded-lg px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-transparent transition-all text-body-md"
        />
      </div>

      <div>
        <label htmlFor="description" className="block text-label-sm text-on-surface mb-1.5">
          وصف المنصة
        </label>
        <textarea
          id="description"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full bg-surface-bright border border-outline-variant/50 rounded-lg px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-transparent transition-all text-body-md resize-none"
        />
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

      <div className="flex justify-end pt-2 border-t border-outline-variant/20">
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
