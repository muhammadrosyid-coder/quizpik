const { redis, storage } = require("./_lib");

// Buka https://ALAMAT-SITUS-ANDA/api/health di peramban untuk memeriksa pemasangan.
module.exports = async (req, res) => {
  const { url, token } = storage();
  const out = {
    api: "ok",
    storageVariables: !!(url && token),
    dosenKey: !!process.env.DOSEN_KEY,
    storageConnection: "belum diperiksa",
  };
  if (url && token) {
    try {
      out.storageConnection = (await redis(["PING"])) === "PONG" ? "ok" : "jawaban tidak terduga";
      out.jumlahHasilTersimpan = await redis(["HLEN", "sbc-cibubur:hasil"]);
    } catch (e) {
      out.storageConnection = "gagal: " + String(e.message || e);
    }
  }
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json(out);
};
