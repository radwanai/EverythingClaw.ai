import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // TODO: Fetch from Prisma
  return NextResponse.json({ automations: [] });
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  // TODO: Create automation via Prisma
  return NextResponse.json({
    automation: {
      id: crypto.randomUUID(),
      name: body.name,
      schedule: body.schedule,
      action: body.action,
      enabled: true,
      createdAt: new Date().toISOString(),
    },
  });
}
