import { NextResponse } from "next/server";
import { takenTimes } from "@/lib/bookings";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const date = new URL(req.url).searchParams.get("date") || "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json({ error: "date=YYYY-MM-DD required" }, { status: 400 });
  }
  const { times, minisCount } = await takenTimes(date);
  return NextResponse.json({ date, taken: times, minisCount }, { headers: { "Cache-Control": "no-store" } });
}
