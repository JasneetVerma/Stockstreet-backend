import dns from "dns";

dns.resolveSrv(
  "_mongodb._tcp.cluster0.a1zrw3f.mongodb.net",
  (err, records) => {
    console.log("ERROR:", err);
    console.log("RECORDS:", records);
  }
);