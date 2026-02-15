import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { message } = await req.json();

  // Phase 1: Stubbed response
  // Phase 2: Will call Claude API directly with tool use
  // Phase 3: Will dispatch to clawdbot agent pool
  const aiResponse = {
    id: crypto.randomUUID(),
    role: "assistant",
    content: `I received your message: "${message}". Full AI responses are coming soon — I'm being set up right now!`,
    createdAt: new Date().toISOString(),
  };

  return NextResponse.json(aiResponse);
}
