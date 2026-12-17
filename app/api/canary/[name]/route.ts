import { tripCanary } from "../../../../lib/canary";

// Every decoy path in next.config.ts is rewritten here. We log the hit and answer like an ordinary missing page.
async function handle(req: Request, ctx: { params: Promise<{ name: string }> }) {
  const { name } = await ctx.params;
  let extra: Record<string, unknown> | undefined;
  if (name === "form" && req.method === "POST") {
    try {
      const j = JSON.parse((await req.text()).slice(0, 500));
      extra = { source: String(j.source ?? "").slice(0, 40), reason: String(j.reason ?? "").slice(0, 40) };
    } catch { /* ignore a malformed report */ }
  }
  tripCanary(name.slice(0, 40), req, extra);
  return new Response("Not found", { status: 404, headers: { "cache-control": "no-store" } });
}

export { handle as GET, handle as POST, handle as HEAD, handle as PUT, handle as DELETE };
