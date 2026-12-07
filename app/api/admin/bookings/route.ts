import { NextResponse } from "next/server";
import { listBookings } from "@/lib/bookings";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const token = process.env.ADMIN_TOKEN;
  if (!token) {
    return NextResponse.json({ error: "Admin is not configured (ADMIN_TOKEN is not set)." }, { status: 503 });
  }
  const url = new URL(req.url);
  const provided = req.headers.get("x-admin-token") || url.searchParams.get("token");
  if (provided !== token) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const bookings = await listBookings(200);
  return NextResponse.json({ count: bookings.length, bookings });
}
