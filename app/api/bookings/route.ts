import { NextResponse } from "next/server";
import { validateBooking, saveBooking, sendBookingEmail, setEmailStatus } from "@/lib/bookings";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field. Accept silently, store nothing.
  const honey = (body as Record<string, unknown>)?.website;
  if (typeof honey === "string" && honey.length > 0) {
    return NextResponse.json({ success: true, id: "ok" });
  }

  const result = validateBooking(body);
  if (!result.ok) {
    return NextResponse.json({ success: false, error: result.error }, { status: 422 });
  }
  const booking = result.value;

  let saved: Awaited<ReturnType<typeof saveBooking>>;
  try {
    saved = await saveBooking(booking);
  } catch {
    // Never promise a booking was saved if the database could not commit.
    console.error("Booking storage unavailable");
    return NextResponse.json({ success: false, error: "network" }, { status: 503 });
  }
  if ("conflict" in saved) {
    return NextResponse.json({ success: false, error: saved.conflict, conflict: true }, { status: 409 });
  }
  const { id, store } = saved;
  const emailStatus = await sendBookingEmail(booking, id);
  await setEmailStatus(id, store, emailStatus);

  return NextResponse.json({
    success: true,
    id,
    store,
    email: emailStatus.startsWith("sent") ? "sent" : "not-sent",
  });
}

export async function GET() {
  return NextResponse.json({ ok: true, service: "futuremk bookings", accepts: "POST /api/bookings" });
}
