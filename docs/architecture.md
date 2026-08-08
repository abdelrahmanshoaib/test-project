# المعمارية ونموذج البيانات

## نظرة عامة

تطبيق Next.js 16 بالـ App Router. الصفحات المحمية تُقرأ من قاعدة البيانات مباشرة في Server Components (بدون حشو منطق في `page.tsx`، كل المنطق في مكونات وواجهات منفصلة)، والعمليات الكتابية تمر عبر REST API (`/api/*`) ثم `router.refresh()`.

```
Browser
  │  (HTML + RSC)
  ▼
src/proxy.ts  ── حماية المسارات المحمية (dashboard/apps/settings)
  ▼
Server Components (pages) ── db.* (Prisma) ── PostgreSQL
  ▲
Client Components (forms) ── fetch("/api/...") ── Route Handlers
```

## مجلدات الملفات

```
prisma/
  schema.prisma      نموذج البيانات
  seed.ts            إنشاء حساب الأدمن من env
src/
  app/
    api/             Route Handlers (REST)
    app/[slug]/      التشغيل العام للتطبيق (iframe معزول)
    apps/            إدارة التطبيقات (list, new, [id], settings, analytics)
    dashboard/       لوحة التحكم
    library/         المكتبة العامة
    settings/        إعدادات المنصة
    login/           تسجيل الدخول
  components/        مكونات الواجهة (server + client)
  generated/prisma/  Prisma Client المُولّد (غير في Git)
  lib/
    db.ts            اتصال Prisma المفرد
    auth.ts          الجلسات (jose JWT)
    validation.ts    مخططات Zod
    apps.ts          تحويلات العرض (status/icon/format)
  proxy.ts           Next.js Proxy (وسطاء الحماية)
```

## نموذج البيانات (Prisma)

### AdminUser
| الحقل | النوع | ملاحظات |
|---|---|---|
| id | String cuid | PK |
| email | String | unique |
| name | String | |
| passwordHash | String | bcrypt |
| role | String | `"admin"` (قابل للتوسعة) |
| createdAt / updatedAt | DateTime | |

### App
| الحقل | النوع | ملاحظات |
|---|---|---|
| id | String cuid | PK |
| slug | String | unique — الرابط العام `/app/[slug]` |
| title / description | String | |
| category | String | تصنيف عربي |
| status | enum `DRAFT/PUBLISHED/PAUSED` | |
| html / css / js | String | كود التطبيق |
| viewCount | Int | يزيد عند كل فتح عام |
| lastUsedAt | DateTime? | آخر فتح |
| publishedAt | DateTime? | وقت النشر الأول |
| deletedAt | DateTime? | حذف ناعم |
| createdAt / updatedAt | DateTime | |

فهارس: `slug` (unique)، `[status, deletedAt]`، `[category]`، `[createdAt]`.

### Setting
| الحقل | النوع | ملاحظات |
|---|---|---|
| id | String cuid | PK |
| key | String | unique (مثل `platformName`) |
| value | String | |
| createdAt / updatedAt | DateTime | |

## القرارات المعمارية

1. **Prisma 7 + driver adapter**: Next 16 يبني بـ Turbopack، وPrisma 7 يتطلب adapter (`@prisma/adapter-pg`) — يُنشأ العميل في `src/lib/db.ts` مرة واحدة.
2. **REST API للكتابة، Server Components للقراءة**: القراءة المباشرة أسرع وأبسط وتجنّب مكالمات شبكة زائدة؛ الكتابة عبر API مع تحقق Zod.
3. **التحقق من الجلسة داخل كل API**: الـ proxy يحمي الصفحات، لكن كل Route Handler يتحقق من الجلسة بنفسه (defense in depth).
4. **حذف ناعم**: الحذف يعيّن `deletedAt` فقط؛ كل الاستعلامات تستثنيه.
5. **المسار العام `/app/[slug]` مقابل أدمن `/apps/[id]`**: Next لا يسمح بمسارين ديناميكيين في نفس المستوى، فخُصّص `/apps/*` للأدمن و`/app/*` للعام (انحراف موثق عن الـ spec الذي اقترح `/apps/[slug]`).
6. **الديناميكية**: صفحات تقرأ DB هي `force-dynamic` لتجنّب تجميد بيانات قديمة في الـ build.

## ملاحظات للـ dev

- بعد تعديل `prisma/schema.prisma` شغّل `npm run db:push` (أو `db:migrate`) ثم أعد `prisma generate`.
- لا تعدّل ملفات `src/generated/prisma` يدويًا.
