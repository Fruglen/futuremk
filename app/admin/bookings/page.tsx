import type { Metadata } from "next";
import { listBookings } from "@/lib/bookings";
import { fmtDate, fmtTime } from "@/lib/site";

export const metadata: Metadata = { title: "Bookings (admin)", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminBookings({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  const expected = process.env.ADMIN_TOKEN;

  let body: React.ReactNode;
  if (!expected) {
    body = (
      <p className="lede">
        The admin view is not configured yet. Set the <strong>ADMIN_TOKEN</strong> environment variable, then open <strong>/admin/bookings?token=YOUR_TOKEN</strong>.
      </p>
    );
  } else if (token !== expected) {
    body = <p className="lede">Unauthorized. Open this page as /admin/bookings?token=YOUR_TOKEN.</p>;
  } else {
    const bookings = await listBookings(300);
    body =
      bookings.length === 0 ? (
        <p className="lede">No booking requests stored yet.</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table className="price-table" style={{ minWidth: 900 }}>
            <thead>
              <tr>
                <th>Received (CT)</th>
                <th>Service</th>
                <th>Requested for</th>
                <th>Client</th>
                <th>Details</th>
                <th>Email to studio</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td>{new Date(b.created_at).toLocaleString("en-US", { timeZone: "America/Chicago" })}<br /><small>{b.id}</small></td>
                  <td>{b.serviceName || b.service}</td>
                  <td>{/^\d{4}-\d{2}-\d{2}$/.test(b.date) ? fmtDate(b.date) : b.date}<br />{/^\d\d:\d\d$/.test(b.time) ? fmtTime(b.time) : b.time}</td>
                  <td>{b.name}{b.company ? <><br /><small>{b.company}</small></> : null}<br /><a href={`mailto:${b.email}`}>{b.email}</a><br />{b.phone}</td>
                  <td><small>{[b.teamSize && `Team: ${b.teamSize}`, b.hours && `Hours: ${b.hours}`, b.location, b.notes].filter(Boolean).join(" · ") || "none"}</small></td>
                  <td><small>{b.email_status}</small></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }

  return (
    <section className="sect" style={{ paddingTop: 140 }}>
      <div className="wrap">
        <h1 className="h2 sm" style={{ marginBottom: 32 }}>Booking requests</h1>
        {body}
      </div>
    </section>
  );
}
