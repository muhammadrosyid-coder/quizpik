const { redis, roster, HASH } = require("./_lib");

module.exports = async (req, res) => {
  const nim = String((req.query && req.query.nim) || "").trim().toUpperCase();
  if (!roster[nim]) return res.status(200).json({ submitted: false });
  try {
    const has = await redis(["HEXISTS", HASH, nim]);
    return res.status(200).json({ submitted: !!has });
  } catch (e) {
    return res.status(200).json({ submitted: false });
  }
};
