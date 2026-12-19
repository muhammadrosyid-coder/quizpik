const roster = require("./_roster.json");

// Mencari variabel lingkungan dari Upstash/Vercel KV, termasuk yang diberi awalan khusus
// (misalnya STORAGE_KV_REST_API_URL).
function findEnv(patterns) {
  const keys = Object.keys(process.env);
  for (const p of patterns) {
    const k = keys.find((x) => p.test(x) && process.env[x]);
    if (k) return process.env[k];
  }
  return "";
}
function storage() {
  const url = findEnv([/^UPSTASH_REDIS_REST_URL$/, /^KV_REST_API_URL$/, /(KV_REST_API_URL|REDIS_REST_URL)$/]);
  const token = findEnv([/^UPSTASH_REDIS_REST_TOKEN$/, /^KV_REST_API_TOKEN$/, /(KV_REST_API_TOKEN|REDIS_REST_TOKEN)$/]);
  return { url, token };
}

async function redis(cmd) {
  const { url, token } = storage();
  if (!url || !token) throw new Error("storage-not-configured");
  const r = await fetch(url, {
    method: "POST",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify(cmd),
  });
  let j = {};
  try { j = await r.json(); } catch (e) { /* abaikan */ }
  if (!r.ok || j.error) throw new Error("storage-error: " + (j.error || r.status));
  return j.result;
}

module.exports = { redis, roster, storage, HASH: "sbc-cibubur:hasil" };
