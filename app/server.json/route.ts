import { NextResponse } from "next/server";
import serverJson from "../../server.json";

export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json(serverJson, {
    headers: {
      "cache-control": "public, max-age=300",
      "access-control-allow-origin": "*",
    },
  });
}
