const { test } = require("node:test");
const assert = require("node:assert/strict");
const { mkdtempSync, rmSync, readFileSync } = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const dataDir = mkdtempSync(path.join(os.tmpdir(), "futuremk-booking-"));
process.chdir(dataDir);
delete process.env.DATABASE_URL;
delete process.env.VERCEL;
process.env.NODE_ENV = "test";
const { bookingConflict, saveBooking, setEmailStatus, takenTimes } = require(process.env.BOOKING_TEST_MODULE);
const b = (service, time, date = "2027-01-12", hours = "4") => ({
  service, serviceName: service, date, time, name: "Test", email: "test@example.test",
  phone: "5555555555", company: "", location: "Test", teamSize: "10", hours, notes: ""
});
test("full duration overlap, adjacent sessions, previous-day events", () => {
  assert.ok(bookingConflict(b("headshots", "11:00"), [b("event", "09:00")]));
  assert.equal(bookingConflict(b("portrait", "13:00"), [b("event", "09:00")]), null);
  assert.ok(bookingConflict(b("call", "00:30"), [b("event", "19:00", "2027-01-11", "6")]));
  assert.ok(bookingConflict(b("portrait", "10:00"), [b("wedding", "16:00")]));
  assert.equal(bookingConflict(b("minis", "14:15"), [b("minis", "14:00")]), null);
});
test("concurrent local requests cannot persist conflicting slots", async () => {
  const results = await Promise.all([saveBooking(b("headshots", "09:00")), saveBooking(b("call", "10:00"))]);
  assert.equal(results.filter(x => "id" in x).length, 1);
  assert.equal(results.filter(x => "conflict" in x).length, 1);
  const saved = results.find(x => "id" in x);
  const second = await saveBooking(b("portrait", "14:00"));
  await Promise.all([setEmailStatus(saved.id, saved.store, "sent"), setEmailStatus(second.id, second.store, "sent")]);
  assert.equal(readFileSync(path.join(dataDir,"data","bookings.jsonl"),"utf8").trim().split("\n").length, 2);
  const availability = await takenTimes("2027-01-12", "headshots");
  assert.ok(availability.times.includes("09:00"));
});
test("no production file fallback or false success", async () => {
  process.env.NODE_ENV = "production";
  await assert.rejects(saveBooking(b("portrait", "16:00")), /not configured/);
  await assert.rejects(takenTimes("2027-01-12"), /not configured/);
});
test.after(() => rmSync(dataDir, {recursive:true, force:true}));
