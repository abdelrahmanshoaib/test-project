"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import CodeEditor, { type CodeTabs } from "./CodeEditor";
import Icon from "./Icon";
import { APP_CATEGORIES } from "@/lib/apps";

const EMPTY_CODE: CodeTabs = {
  html: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>تطبيقي التعليمي</title>
</head>
<body>
  <div class="container">
    <h1>مرحبًا بكم!</h1>
    <p>اكتب كود تطبيقك هنا…</p>
  </div>
</body>
</html>`,
  css: `:root {
  --primary: #00685f;
  --surface: #f7f9fb;
}

body {
  margin: 0;
  font-family: 'Tajawal', sans-serif;
  background: var(--surface);
}

.container {
  max-width: 600px;
  margin: auto;
  padding: 24px;
}`,
  js: `// اكتب كود JavaScript الخاص بالتطبيق هنا
console.log("App initialized");`,
};

export default function CreateAppForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState(APP_CATEGORIES[0]);
  const [slug, setSlug] = useState("");
  const [code, setCode] = useState<CodeTabs>(EMPTY_CODE);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(publish: boolean) {
    setSaving(true);
    setError(null);

    const res = await fetch("/api/apps", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        description,
        category,
        slug,
        status: publish ? "PUBLISHED" : "DRAFT",
        html: code.html,
        css: code.css,
        js: code.js,
      }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.message ?? "تعذر حفظ التطبيق");
      setSaving(false);
      return;
    }

    const data = await res.json();
    router.push(`/apps/${data.app.id}`);
    router.refresh();
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-4 flex flex-col gap-6">
        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0px_4px_20px_rgba(0,0,0,0.05)] border border-outline-variant/20 flex flex-col gap-5">
          <div>
            <label htmlFor="title" className="block text-label-sm text-on-surface mb-1.5">
              اسم التطبيق
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="مثال: اختبار سورة الضحى"
              className="w-full bg-surface-bright border border-outline-variant/50 rounded-lg px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-transparent transition-all text-body-md placeholder:text-outline-variant"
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
              placeholder="اكتب وصفاً موجزاً لما يقدمه التطبيق..."
              className="w-full bg-surface-bright border border-outline-variant/50 rounded-lg px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-transparent transition-all text-body-md placeholder:text-outline-variant resize-none"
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
        </div>

        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0px_4px_20px_rgba(0,0,0,0.05)] border border-outline-variant/20">
          <label htmlFor="slug" className="block text-label-sm text-on-surface mb-2">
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
              placeholder="surah-ad-duha"
              className="flex-1 bg-transparent border-none p-0 text-sm font-code text-primary-container focus:ring-0 w-full dir-ltr"
            />
          </div>
          <p className="text-xs text-outline mt-2">
            هذا هو الرابط الذي سيتم مشاركته مع الطلاب.
          </p>
        </div>
      </div>

      <div className="lg:col-span-8 flex flex-col">
        <CodeEditor value={code} onChange={setCode} />
      </div>

      {error && (
        <div
          className="lg:col-span-12 flex items-center gap-2 bg-error-container text-on-error-container px-4 py-3 rounded-lg text-body-md"
          role="alert"
        >
          <Icon name="error" className="text-[20px]" />
          {error}
        </div>
      )}

      <div className="lg:col-span-12 mt-2 flex justify-end gap-4 border-t border-outline-variant/20 pt-6">
        <button
          onClick={() => router.push("/apps")}
          className="px-6 py-2.5 rounded-lg border border-outline-variant text-on-surface-variant text-body-md hover:bg-surface-container transition-colors focus:ring-2 focus:ring-outline-variant"
        >
          إلغاء
        </button>
        <button
          onClick={() => handleSubmit(false)}
          disabled={saving}
          className="px-6 py-2.5 rounded-lg border border-primary text-primary text-body-md hover:bg-primary-container/10 transition-colors disabled:opacity-60"
        >
          حفظ كمسودة
        </button>
        <button
          onClick={() => handleSubmit(true)}
          disabled={saving}
          className="px-8 py-2.5 rounded-lg bg-primary-container text-white text-title-md font-bold hover:bg-primary-container/90 transition-colors shadow-sm hover:shadow-md flex items-center gap-2 focus:ring-2 focus:ring-offset-2 focus:ring-primary-container disabled:opacity-60"
        >
          {saving ? (
            <Icon name="progress_activity" className="animate-spin" />
          ) : (
            <Icon name="publish" />
          )}
          إنشاء ونشر التطبيق
        </button>
      </div>
    </div>
  );
}
