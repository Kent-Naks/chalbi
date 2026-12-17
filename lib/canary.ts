// Security canaries: decoy URLs that nothing legitimate ever visits. A hit means a scanner or attacker is probing.
// Each hit is written to the server log as one "[CANARY]" JSON line. To get a real alert, set CANARY_WEBHOOK_URL
// (a Discord or Slack webhook URL, or an n8n Webhook node) and each hit is also posted there as JSON.

const seen = new Map<string, number>();

export function tripCanary(name: string, req: Request, extra?: Record<string, unknown>) {
  const h = req.headers;
  const ip = (h.get("x-forwarded-for") ?? h.get("x-real-ip") ?? "unknown").split(",")[0].trim();
  // At most one log line per IP and canary every 30 seconds, so a flood cannot fill the logs.
  const key = `${ip}|${name}`;
  const now = Date.now();
  if (now - (seen.get(key) ?? 0) < 30_000) return;
  seen.set(key, now);
  if (seen.size > 500) seen.clear();

  const hit = { canary: name, method: req.method, path: new URL(req.url).pathname, ip, ua: (h.get("user-agent") ?? "").slice(0, 160), at: new Date(now).toISOString(), ...extra };
  console.warn("[CANARY]", JSON.stringify(hit));
  if (!process.env.CANARY_WEBHOOK_URL) console.warn("[CANARY] no CANARY_WEBHOOK_URL set, so no alert is sent");
  const hook = process.env.CANARY_WEBHOOK_URL;
  if (hook) {
    // One flat JSON object. "content" is read by Discord, "text" by Slack, "message" by n8n. Fields: canary, method, path, ip, ua, at, plus a ready-made "message" line to put in an email.
    const message = `Chalbi alert: ${name} was hit from ${ip} on ${hit.path}`;
    fetch(hook, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...hit, message, content: message, text: message }) }).then((r) => { if (!r.ok) console.warn("[CANARY] webhook answered", r.status, "- check CANARY_WEBHOOK_URL"); }).catch((e) => console.warn("[CANARY] webhook failed:", e instanceof Error ? e.message : e));
  }
}
