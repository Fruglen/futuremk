import type { Metadata } from "next";
import { listBookings } from "@/lib/bookings";

export const metadata: Metadata = { title: "Bookings — Future MK Admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminBookings({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;
  const expected = process.env.ADMIN_TOKEN;

  let body: React.ReactNode;
  if (!expected) {
    body = <p className="lede">The admin view is not configured yet. Set the <strong>ADMIN_TOKEN</strong> environment variable, then open this page as <strong>/admin/bookings?token=YOUR_TOKEN</strong>.</p>;
  } else if (token !== expected) {
    body = <p className="lede">Unauthorized. Open this page as <strong>/admin/bookings?token=YOUR_TOKEN</strong>.</p>;
  } else {
    const bookings = await listBookings(200);
    body = bookings.length === 0 ? (
      <p className="lede">No booking requests stored yet.</p>
    ) : (
      <div className="price-table">
        <table>
          <thead>
            <tr><th>Received</th><th>Service</th><th>Date</th><th>Time</th><th>Name</th><th>Contact</th><th>Email to studio</th></tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id}>
                <td>{new Date(b.created_at).toLocaleString("en-US", { timeZone: "America/Chicago" })} CT</td>
                <td>{b.service}</td>
                <td>{b.date}</td>
                <td>{b.time}</td>
                <td>{b.name}{b.location ? <><br /><small>{b.location}</small></> : null}{b.notes ? <><br /><small>{b.notes}</small></> : null}</td>
                <td>{b.email}<br />{b.phone}</td>
                <td>{b.email_status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <p className="kicker">Future MK · Admin</p>
          <h1 className="h-big" style={{ marginTop: 16 }}>Booking requests</h1>
          <div style={{ marginTop: 24 }}>{body}</div>
        </div>
      </section>
    </main>
  );
}
