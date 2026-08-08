import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { appUpsertSchema } from "@/lib/validation";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "غير مصرح" }, { status: 401 });
  }

  const apps = await db.app.findMany({
    where: { deletedAt: null },
    orderBy: { updatedAt: "desc" },
  });

  return NextResponse.json({ apps });
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "غير مصرح" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "طلب غير صالح" }, { status: 400 });
  }

  const parsed = appUpsertSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0]?.message ?? "بيانات غير صالحة" },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const existing = await db.app.findUnique({
    where: { slug: data.slug },
    select: { id: true, deletedAt: true },
  });

  if (existing && !existing.deletedAt) {
    return NextResponse.json(
      { message: "هذا المعرف (slug) مستخدم بالفعل" },
      { status: 409 }
    );
  }

  const now = new Date();
  const app = await db.app.create({
    data: {
      slug: data.slug,
      title: data.title,
      description: data.description,
      category: data.category,
      status: data.status,
      html: data.html,
      css: data.css,
      js: data.js,
      publishedAt: data.status === "PUBLISHED" ? now : null,
    },
  });

  return NextResponse.json({ app }, { status: 201 });
}
