# نموذج الأمان والعزل

## 1. عزل التطبيقات العامة (الأهم)

التطبيقات التعليمية هي كود **غير موثوق** يكتبه المستخدم (HTML/CSS/JS). تشغيله في نفس origin لوحة الأدمن يعني أن كود الطالب يستطيع قراءة الكوكيز والوصول إلى DB API. الحل المتبع:

```html
<iframe
  srcDoc={documentHtml}
  sandbox="allow-scripts allow-forms allow-modals allow-popups"
/>
```

- **بدون `allow-same-origin`** → الـ iframe يحصل على **opaque origin** منفصل تمامًا عن الأب.
- كود التطبيق **لا يستطيع** قراءة `document.cookie` الخاص بالمنصة، ولا `localStorage`، ولا `fetch` لنفس الأصل، ولا الوصول إلى والد الـ iframe.
- `allow-scripts` تسمح بتشغيل JS الطالب داخل هذه البيئة المعزولة.

> إذا أضفت `allow-same-origin` في يوم ما، أزل التطبيقات غير الموثوقة أو افصلها على نطاق فرعي (مثل `apps.learnwithamola.com`).

## 2. CSP (Content Security Policy)

في `next.config.ts`، مسار `/app/:slug*` يضيف:

```
default-src 'none'
frame-ancestors 'self'
base-uri 'self'
form-action 'self'
```

- يمنع تحميل أي موارد غير متوقعة داخل صفحة التشغيل نفسها (التي تبقى تحت سيطرتنا).
- `frame-ancestors 'self'` يمنع تضمين صفحة التطبيق في موقع خارجي (clickjacking).

الصفحات المحمية (`/dashboard`, `/apps/*`, `/settings/*`) تضيف:
- `X-Frame-Options: DENY` — تمنع تضمين لوحة التحكم في frames.
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`

## 3. الجلسات والمصادقة

- جلسة JWT (HS256) موقعة بـ `AUTH_SECRET`، مخزنة في كوكي **httpOnly + SameSite=Lax + Secure** (في الإنتاج).
- JS العميل لا يقرأ الكوكي — الحماية من XSS.
- `AUTH_SECRET` يجب أن يكون ≥ 32 حرفًا عشوائيًا ولا يُكشف.
- الـ Proxy (`src/proxy.ts`) يعيد التوجيه غير المسجلين من الصفحات المحمية إلى `/login?next=...`.
- **كل Route Handler يحمي نفسه بتحقق الجلسة** (defense in depth) — لا نعتمد على الـ proxy وحده.

## 4. التحقق من المدخلات

- كل مدخلات API تمر عبر مخططات **Zod** قبل أي عملية DB.
- كلمة مرور الأدمن مخزنة **bcrypt** (cost 12) — لا تُخزن نصية أبدًا.
- الـ slug مُقيّد بـ regex `^[a-z0-9]+(?:-[a-z0-9]+)*$` لمنع مسارات غريبة.

## 5. الحذف الناعم

- الحذف يعيّن `deletedAt` بدل إزالة الصف — قابل للاسترجاع.
- كل الاستعلامات تستثني `deletedAt: null`.
- التطبيق المحذوف لا يظهر في المكتبة ولا يمكن فتحه (`/app/[slug]` يبحث فقط عن منشور وغير محذوف).

## 6. الملخص — قائمة تحقق

- [x] iframe sandbox بدون `allow-same-origin`
- [x] CSP على `/app/*`
- [x] X-Frame-Options: DENY على لوحة الأدمن
- [x] كوكي httpOnly + SameSite
- [x] Zod على كل API
- [x] bcrypt لكلمة المرور
- [x] تحقق الجلسة داخل كل API وليس فقط في proxy
- [x] soft delete + استبعاد المحذوف
- [ ] (اختياري) rate limiting على `/api/auth/login` — لتنفيذ مستقبلي
- [ ] (اختياري) فصل التطبيقات العامة على نطاق فرعي — للتحجيم
