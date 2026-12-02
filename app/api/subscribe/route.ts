// Saves a reader's email when a gated resource opens (/community/<slug>): Resend contacts, one audience.
// Env (Vercel → Settings → Environment Variables): RESEND_API_KEY, RESEND_AUDIENCE_ID. Without them it answers 503.
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const email = String(b.email || "").trim().toLowerCase(), slug = String(b.slug || "").slice(0, 80);
  if (b.company) return Response.json({ ok: true });   // a bot filled the hidden field
  if (!EMAIL.test(email) || !/^[a-z0-9-]+$/.test(slug)) return Response.json({ ok: false, error: "bad email" }, { status: 400 });
  const key = process.env.RESEND_API_KEY, audience = process.env.RESEND_AUDIENCE_ID;
  if (!key || !audience) return Response.json({ ok: false, error: "not set up" }, { status: 503 });
  const r = await fetch(`https://api.resend.com/audiences/${audience}/contacts`, {
    method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ email, unsubscribed: false }),
  });
  if (!r.ok && r.status !== 409) return Response.json({ ok: false, error: "could not save" }, { status: 502 });
  console.log(JSON.stringify({ subscribe: slug, lang: b.lang }));   // which resource brought them (Vercel logs)
  return Response.json({ ok: true });
}
