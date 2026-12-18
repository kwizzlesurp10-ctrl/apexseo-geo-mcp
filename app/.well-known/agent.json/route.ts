import { NextRequest, NextResponse } from "next/server";
import { buildAgentCard } from "@/lib/discovery";

export const dynamic = "force-dynamic";

export function GET(req: NextRequest) {
  return NextResponse.json(buildAgentCard(req.nextUrl.origin), {
    headers: {
      "cache-control": "public, max-age=300",
      "access-control-allow-origin": "*",
    },
  });
}
