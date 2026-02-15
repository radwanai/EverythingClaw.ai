import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // TODO: Fetch from Prisma
  return NextResponse.json({ conversations: [] });
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  // TODO: Create conversation via Prisma
  return NextResponse.json({
    conversation: {
      id: crypto.randomUUID(),
      channel: body.channel || "web",
      createdAt: new Date().toISOString(),
    },
  });
}
