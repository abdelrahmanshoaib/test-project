import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { z } from "zod";

const settingsSchema = z.object({
  platformName: z.string().trim().min(2).max(60).optional(),
  platformDescription: z.string().trim().max(200).optional(),
});

const SETTING_KEYS = ["platformName", "platformDescription"] as const;

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "غير مصرح" }, { status: 401 });
  }

  const settings = await db.setting.findMany({
    where: { key: { in: [...SETTING_KEYS] } },
  });

  const result: Record<string, string> = {};
  for (const s of settings) result[s.key] = s.value;

  return NextResponse.json({ settings: result });
}

export async function PATCH(request: Request) {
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

  const parsed = settingsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0]?.message ?? "بيانات غير صالحة" },
      { status: 400 }
    );
  }

  const data = parsed.data;

  for (const [key, value] of Object.entries(data)) {
    if (value === undefined) continue;
    await db.setting.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    });
  }

  return NextResponse.json({ success: true });
}
