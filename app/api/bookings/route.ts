import { NextResponse } from "next/server";
import { validateBooking, saveBooking, sendBookingEmail } from "@/lib/bookings";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request." }, { status: 400 });
  }

  // honeypot: bots fill the invisible field — accept silently, store nothing
  const honey = (body as Record<string, unknown>)?._honey;
  if (typeof honey === "string" && honey.length > 0) {
    return NextResponse.json({ success: true });
  }

  const result = validateBooking(body);
  if (!result.ok) {
    return NextResponse.json({ success: false, error: result.error }, { status: 422 });
  }

  const emailStatus = await sendBookingEmail(result.booking);
  const { id, store } = await saveBooking(result.booking, emailStatus);
  return NextResponse.json({ success: true, id, store, email: emailStatus.startsWith("sent") ? "sent" : "queued" });
}

export async function GET() {
  return NextResponse.json({ ok: true, service: "futuremk bookings", accepts: "POST /api/bookings" });
}
