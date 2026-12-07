import { NextResponse } from "next/server";
import { validateBooking, saveBooking, sendBookingEmail, setEmailStatus, slotConflict } from "@/lib/bookings";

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

  const conflict = await slotConflict(booking);
  if (conflict) {
    return NextResponse.json({ success: false, error: conflict, conflict: true }, { status: 409 });
  }

  // Store first, so a mail failure can never lose a booking.
  const { id, store } = await saveBooking(booking);
  const emailStatus = await sendBookingEmail(booking, id);
  await setEmailStatus(id, store, emailStatus);

  return NextResponse.json({
    success: true,
    id,
    store,
    email: emailStatus.startsWith("sent") ? "sent" : "queued",
  });
}

export async function GET() {
  return NextResponse.json({ ok: true, service: "futuremk bookings", accepts: "POST /api/bookings" });
}
