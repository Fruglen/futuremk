// Run against an isolated disposable PostgreSQL database only.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const { Client } = require("pg");
const url = process.env.BOOKING_TEST_DATABASE_URL;
if (!url) throw new Error("BOOKING_TEST_DATABASE_URL must point to a disposable test database");
const modulePath = process.env.BOOKING_TEST_MODULE;
const date = "2027-01-12";
const booking = (service,time,hours="4") => ({service,serviceName:service,date,time,hours,name:"Synthetic test",email:"test@example.test",phone:"5555555555",company:"",location:"Test",teamSize:"10",notes:""});
function worker(value, db = url) {
  return new Promise((resolve,reject) => {
    const script = 'require(process.env.BOOKING_TEST_MODULE).saveBooking(JSON.parse(process.argv[1])).then(v=>{console.log(JSON.stringify(v));process.exit(0)},e=>{console.log(JSON.stringify({failed:true,message:e.message}));process.exit(0)})';
    const p = spawn(process.execPath, ["-e",script,JSON.stringify(value)], {env:{...process.env,DATABASE_URL:db,NODE_ENV:"production",BOOKING_TEST_MODULE:modulePath}});
    let out="", err="";
    p.stdout.on("data", x=>out+=x); p.stderr.on("data",x=>err+=x);
    p.on("error", reject); p.on("close",code=>{if(code!==0)reject(Error(err));else try {resolve(JSON.parse(out.trim().split("\n").at(-1)))}catch(e){reject(e)}});
  });
}
test("competing requests across processes commit exactly one row", async () => {
  const client = new Client({connectionString:url});
  await client.connect();
  try {
    // Safety: refuse a database already containing booking data/schema.
    const check=await client.query("SELECT to_regclass('fmk_bookings') AS existing");
    assert.equal(check.rows[0].existing,null,"Use a fresh disposable database");
    const results=await Promise.all([worker(booking("event","09:00","6")),worker(booking("portrait","10:00"))]);
    assert.equal(results.filter(x=>x.id).length,1,JSON.stringify(results));
    assert.equal(results.filter(x=>x.conflict).length,1,JSON.stringify(results));
    assert.equal((await client.query("select count(*)::int AS count FROM fmk_bookings")).rows[0].count,1);
    const another=await worker(booking("portrait","16:00"));
    assert.equal(another.store,"postgres");
    assert.equal((await client.query("select count(*)::int AS count FROM fmk_bookings")).rows[0].count,2);
  } finally {await client.end()}
});
test("database connection failure does not fall back to a file or report success", async()=>{
  // Use an explicit separate, unreachable test URL; never a customer database.
  const unavailable=process.env.BOOKING_TEST_UNAVAILABLE_DATABASE_URL;
  assert.ok(unavailable,"Set a deliberately unavailable disposable test endpoint");
  assert.equal((await worker(booking("portrait","17:00"), unavailable)).failed,true);
});
