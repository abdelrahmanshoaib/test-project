# مرجع واجهات REST

جميع الواجهات تعيد JSON. الواجهات المحمية تتطلب جلسة صالحة (كوكي `amola_session`).

## Auth

### POST /api/auth/login
Body:
```json
{ "email": "admin@example.com", "password": "..." }
```
- `200` → `{ "success": true }` ويضبط كوكي الجلسة.
- `400` — صيغة غير صالحة، `401` — بيانات خاطئة.

### POST /api/auth/logout
يمسح كوكي الجلسة. يعيد `{ "success": true }`.

### GET /api/auth/session
- `200` → `{ "authenticated": true, "email": "..." }`
- `401` → `{ "authenticated": false }`

## التطبيقات (محمية)

### GET /api/apps
قائمة التطبيقات غير المحذوفة، الأحدث أولًا. → `{ "apps": App[] }`

### POST /api/apps
إنشاء تطبيق جديد.
```json
{
  "title": "اختبار سورة الضحى",
  "slug": "surah-ad-duha",
  "description": "...",
  "category": "قرآن وتعليم إسلامي",
  "status": "PUBLISHED",
  "html": "<!DOCTYPE html>...",
  "css": "...",
  "js": "..."
}
```
- `201` → `{ "app": App }`
- `409` — slug مستخدم.

### GET /api/apps/[id]
→ `{ "app": App }` أو `404`.

### PATCH /api/apps/[id]
تحديث جزئي — كل الحقول اختيارية.
- `200` → `{ "app": App }`
- `409` — slug مستخدم من قبل تطبيق آخر.

### DELETE /api/apps/[id]
حذف ناعم (`deletedAt`). → `{ "success": true }`

## المشاهدات (عامة)

### POST /api/apps/[slug]/view
تزيد `viewCount` وتحدّث `lastUsedAt` لتطبيق منشور. يُستدعى من صفحة التشغيل العام.
- `200` → `{ "success": true }`، `404` — غير موجود/غير منشور.

## الإعدادات (محمية)

### GET /api/settings
→ `{ "settings": { "platformName": "...", "platformDescription": "..." } }`

### PATCH /api/settings
```json
{ "platformName": "اسم جديد", "platformDescription": "وصف جديد" }
```
→ `{ "success": true }`

## التحقق من البيانات (Zod)

| الواجهة | المخطط |
|---|---|
| login | `loginSchema` (email + password) |
| apps POST/PATCH | `appUpsertSchema` (title, slug, description?, category?, status?, html/css/js?) |
| settings | `settingsSchema` |

استجابات الأخطاء تأتي دائمًا بالشكل `{ "message": "..." }`.
