const { redis, roster, HASH } = require("./_lib");

const TOPICS = ["p1", "p2", "aw", "pk", "poem", "dig"];
const num = (v, max) => Math.max(0, Math.min(max, Math.round(Number(v)) || 0));
const valid = (v, max) => Number.isInteger(v) && v >= 0 && v <= max;

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "method" });
  let b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b); } catch (e) { b = null; } }
  if (!b || typeof b !== "object") return res.status(400).json({ error: "body" });

  const nim = String(b.nim || "").trim().toUpperCase();
  if (!roster[nim]) return res.status(400).json({ error: "nim" });

  if (![b.benar, b.salah, b.kosong].every((v) => valid(v, 40)) || b.benar + b.salah + b.kosong !== 40) {
    return res.status(400).json({ error: "skor" });
  }
  const benar = b.benar, salah = b.salah, kosong = b.kosong;

  const perTopik = {};
  TOPICS.forEach((k) => { perTopik[k] = num(b.perTopik && b.perTopik[k], 10); });

  const rec = {
    nim,
    nama: roster[nim],               // nama diambil dari daftar kelas, bukan dari kiriman
    benar, salah, kosong,
    nilai: Math.round(10 + (90 * benar) / 40), // dihitung ulang di server
    detik: num(b.detik, 3 * 3600),
    otomatis: !!b.otomatis,
    waktuKirim: Date.now(),
    perTopik,
  };

  try {
    const added = await redis(["HSETNX", HASH, nim, JSON.stringify(rec)]);
    if (!added) return res.status(409).json({ error: "sudah" });
    return res.status(200).json({ ok: true, nilai: rec.nilai });
  } catch (e) {
    return res.status(500).json({ error: String(e.message || e) });
  }
};
