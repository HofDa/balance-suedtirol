import { NextResponse } from "next/server";

export const dynamic = "force-static";

export function GET() {
  return NextResponse.json({
    status: "ok",
    // Kein Zeitstempel: Die Route ist statisch und würde nur den Bauzeitpunkt
    // melden, was wie eine aktuelle Prüfung aussähe.
    service: "balance-web"
  });
}
