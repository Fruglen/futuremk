import { NextResponse } from "next/server";
import { takenTimes } from "@/lib/bookings";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const params = new URL(req.url).searchParams;
  const date = params.get("date") || "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date) {
    return NextResponse.json({ error: "date=YYYY-MM-DD required" }, { status: 400 });
  }
  try {
    const { times, minisCount } = await takenTimes(date, params.get("service") || undefined, params.get("hours") || "4");
    return NextResponse.json({ date, taken: times, minisCount }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Availability temporarily unavailable" }, { status: 503 });
  }
}
