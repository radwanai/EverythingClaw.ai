import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // TODO: Fetch installed skills from Prisma
  return NextResponse.json({ skills: [] });
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  // TODO: Install skill via Prisma
  return NextResponse.json({
    skill: {
      id: crypto.randomUUID(),
      skillId: body.skillId,
      createdAt: new Date().toISOString(),
    },
  });
}
