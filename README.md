# تعلم مع أمولة — Learn With Amola

منصة نشر تعليمية: أنشئ تطبيقات تعليمية صغيرة (HTML/CSS/JS) وشاركها مع طلابك من خلال روابط عامة آمنة.

## المميزات

- **لوحة تحكم** للأدمن مع إحصائيات حقيقية (عدد التطبيقات، المشاهدات، آخر استخدام).
- **إدارة تطبيقات** كاملة: إنشاء، تعديل كود، إيقاف/نشر/مسودة، حذف ناعم (soft delete).
- **محرر كود** بـ CodeMirror 6 مع أرقام أسطر و syntax highlighting و 3 تبويبات (HTML/CSS/JS).
- **مكتبة عامة** `/library` لعرض التطبيقات المنشورة.
- **تشغيل آمن** للتطبيقات على `/app/[slug]` داخل iframe معزول (`sandbox`) و CSP — كود الطلاب لا يلمس الكوكيز أو التخزين أو الأصول.
- **إعدادات المنصة** (اسم + وصف) تُخزن في DB وتظهر للمستخدمين.
- **أناليتكس**: تتبع المشاهدات لكل تطبيق.
- **RTL بالكامل** بالعربية + خط IBM Plex Sans Arabic.

## التقنيات

| | |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19 + Tailwind CSS v4 |
| Database | PostgreSQL + Prisma 7 (driver adapter `@prisma/adapter-pg`) |
| Auth | جلسات JWT (jose) في كوكيز httpOnly — حساب أدمن واحد قابل للتوسعة |
| Validation | Zod |
| Editor | CodeMirror 6 |
| Fonts | IBM Plex Sans Arabic + JetBrains Mono (next/font) + Material Symbols |

## التشغيل محليًا

### 1. التبعيات

```bash
npm install
```

### 2. الإعدادات (قاعدة بيانات PostgreSQL)

1. أنشئ قاعدة بيانات Postgres (موصى به: [Neon](https://neon.tech) المجاني — يصلح أيضًا لنشر Vercel).
2. انسخ `.env.example` إلى `.env` وعبّئ القيم:

```bash
cp .env.example .env
```

| المتغير | الوصف |
|---|---|
| `DATABASE_URL` | رابط اتصال PostgreSQL |
| `ADMIN_EMAIL` | بريد حساب الأدمن (للسيد) |
| `ADMIN_PASSWORD` | كلمة مرور الأدمن (للسيد) |
| `AUTH_SECRET` | سر توقيع جلسات JWT (≥ 32 حرفًا) |
| `NEXT_PUBLIC_APP_URL` | أصل الرابط العام للتطبيقات |

### 3. تهيئة قاعدة البيانات + حساب الأدمن

```bash
npm run db:setup
```

يعمل: `prisma db push` لإنشاء الجداول ثم `tsx prisma/seed.ts` لإنشاء حساب الأدمن من متغيرات `.env`.

### 4. التشغيل

```bash
npm run dev
```

ثم افتح:

- `http://localhost:3000/login` — دخول الأدمن
- `http://localhost:3000/dashboard` — لوحة التحكم
- `http://localhost:3000/library` — المكتبة العامة
- `http://localhost:3000/app/[slug]` — رابط التطبيق العام

## Scripts

| أمر | الوظيفة |
|---|---|
| `npm run dev` | تشغيل بيئة التطوير |
| `npm run build` | بناء إنتاجي |
| `npm run start` | تشغيل الإنتاج |
| `npm run lint` | فحص ESLint |
| `npm run typecheck` | فحص TypeScript |
| `npm run db:migrate` | إنشاء/تطبيق migrations |
| `npm run db:push` | مزامنة schema مع DB بدون migrations |
| `npm run db:seed` | إنشاء حساب الأدمن |
| `npm run db:setup` | push + seed |
| `npm run db:studio` | فتح Prisma Studio |

## النشر على Vercel

1. ارفع المشروع إلى GitHub ثم استورده في Vercel.
2. في Vercel، أنشئ قاعدة بيانات Postgres (Neon/Turso) أو استخدم رابط Neon الحالي.
3. أضف متغيرات البيئة في إعدادات المشروع: `DATABASE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `AUTH_SECRET`, `NEXT_PUBLIC_APP_URL`.
4. `prisma generate` يعمل تلقائيًا عبر سكربت `postinstall`.
5. نفّذ `npm run db:push` و `npm run db:seed` مرة واحدة (محليًا ضد نفس قاعدة البيانات، أو عبر Neon console).
6. انشر.

> **ملاحظة**: `src/generated/prisma` مستبعد من Git ويُعاد توليده في `postinstall`.

## المسارات

| المسار | الوصول | الوصف |
|---|---|---|
| `/` | عام | توجيه إلى `/library` |
| `/library` | عام | المكتبة العامة للتطبيقات المنشورة |
| `/app/[slug]` | عام | تشغيل التطبيق داخل iframe معزول |
| `/login` | عام | تسجيل الدخول |
| `/dashboard` | أدمن | لوحة التحكم والإحصائيات |
| `/apps` | أدمن | إدارة التطبيقات |
| `/apps/new` | أدمن | إنشاء تطبيق |
| `/apps/[id]` | أدمن | تعديل كود التطبيق |
| `/apps/[id]/settings` | أدمن | إعدادات التطبيق (اسم/وصف/تصنيف/رابط) |
| `/apps/[id]/analytics` | أدمن | إحصائيات التطبيق |
| `/settings` | أدمن | إعدادات المنصة |

## الأمان

- **عزل التطبيقات العامة**: `iframe sandbox="allow-scripts allow-forms allow-modals allow-popups"` بدون `allow-same-origin` → أصل معزول (opaque origin) لا يصل للكوكيز ولا التخزين ولا لوحة الأدمن.
- **CSP** على `/app/*` يقيّد الفرامنج والحمل.
- **جلسات** httpOnly + SameSite=lax، الكوكي غير قابل للقراءة من JS.
- **مدخلات مُتحقق منها** بـ Zod في كل API.
- **كلمات مرور** مُجزّأة بـ bcrypt.
- **تسميم/هروب** كود HTML في `srcDoc` يتم حقنه كتجزئة نصية داخل sandbox.

انظر [docs/security.md](docs/security.md) للتفاصيل.

## التوثيق

- [docs/architecture.md](docs/architecture.md) — المعمارية ونموذج البيانات
- [docs/api.md](docs/api.md) — مرجع واجهات REST
- [docs/security.md](docs/security.md) — نموذج الأمان والعزل
