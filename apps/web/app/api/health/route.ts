import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "mint-web",
    executionMode: "paper-only",
    liveExecutionEnabled: false,
    timestamp: new Date().toISOString()
  });
}
