import { NextRequest } from "next/server";
import { buildLlmsFullTxt } from "@/lib/discovery";

export const dynamic = "force-dynamic";

export function GET(req: NextRequest) {
  return new Response(buildLlmsFullTxt(req.nextUrl.origin), {
    status: 200,
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=300",
      "access-control-allow-origin": "*",
    },
  });
}
