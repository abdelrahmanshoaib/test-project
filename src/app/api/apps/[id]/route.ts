import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { appUpsertSchema } from "@/lib/validation";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, { params }: RouteContext) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "غير مصرح" }, { status: 401 });
  }

  const { id } = await params;
  const app = await db.app.findFirst({
    where: { id, deletedAt: null },
  });

  if (!app) {
    return NextResponse.json({ message: "التطبيق غير موجود" }, { status: 404 });
  }

  return NextResponse.json({ app });
}

export async function PATCH(request: Request, { params }: RouteContext) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "غير مصرح" }, { status: 401 });
  }

  const { id } = await params;
  const existing = await db.app.findFirst({
    where: { id, deletedAt: null },
    select: { id: true, status: true },
  });
  if (!existing) {
    return NextResponse.json({ message: "التطبيق غير موجود" }, { status: 404 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "طلب غير صالح" }, { status: 400 });
  }

  const parsed = appUpsertSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0]?.message ?? "بيانات غير صالحة" },
      { status: 400 }
    );
  }

  const data = parsed.data;

  if (data.slug) {
    const slugOwner = await db.app.findUnique({
      where: { slug: data.slug },
      select: { id: true },
    });
    if (slugOwner && slugOwner.id !== id) {
      return NextResponse.json(
        { message: "هذا المعرف (slug) مستخدم بالفعل" },
        { status: 409 }
      );
    }
  }

  const wasPublished = existing.status === "PUBLISHED";
  const now = new Date();

  const app = await db.app.update({
    where: { id },
    data: {
      ...data,
      publishedAt:
        data.status === "PUBLISHED" && !wasPublished
          ? now
          : data.status && data.status !== "PUBLISHED"
            ? null
            : undefined,
    },
  });

  return NextResponse.json({ app });
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "غير مصرح" }, { status: 401 });
  }

  const { id } = await params;
  const existing = await db.app.findFirst({
    where: { id, deletedAt: null },
    select: { id: true },
  });
  if (!existing) {
    return NextResponse.json({ message: "التطبيق غير موجود" }, { status: 404 });
  }

  // Soft delete
  await db.app.update({
    where: { id },
    data: { deletedAt: new Date() },
  });

  return NextResponse.json({ success: true });
}
