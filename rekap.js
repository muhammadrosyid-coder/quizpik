const crypto = require("crypto");
const { redis, HASH } = require("./_lib");

function same(a, b) {
  const x = crypto.createHash("sha256").update(String(a)).digest();
  const y = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
}

module.exports = async (req, res) => {
  const key = process.env.DOSEN_KEY;
  if (!key) return res.status(500).json({ error: "DOSEN_KEY belum diatur" });
  if (!same(req.headers["x-dosen-key"] || "", key)) return res.status(401).json({ error: "sandi" });
  try {
    const flat = (await redis(["HGETALL", HASH])) || [];
    const rows = [];
    for (let i = 1; i < flat.length; i += 2) {
      try { rows.push(JSON.parse(flat[i])); } catch (e) { /* lewati data rusak */ }
    }
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).json({ rows });
  } catch (e) {
    return res.status(500).json({ error: String(e.message || e) });
  }
};
