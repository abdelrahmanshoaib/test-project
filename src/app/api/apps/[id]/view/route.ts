import { NextResponse } from "next/server";
import { db } from "@/lib/db";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(_request: Request, { params }: RouteContext) {
  const { id: slug } = await params;

  const app = await db.app.findFirst({
    where: { slug, deletedAt: null, status: "PUBLISHED" },
    select: { id: true },
  });
  if (!app) {
    return NextResponse.json({ message: "التطبيق غير موجود" }, { status: 404 });
  }

  await db.app.update({
    where: { id: app.id },
    data: {
      viewCount: { increment: 1 },
      lastUsedAt: new Date(),
    },
  });

  return NextResponse.json({ success: true });
}
