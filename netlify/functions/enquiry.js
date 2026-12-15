import { json, sameOrigin, readJson, str, contactOk, limited, saveRequest, notify, clientIp } from "./_lib.js";

export const config = { path: "/api/enquiry" };

export default async (req, ctx) => {
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405, { allow: "POST" });
  if (!sameOrigin(req)) return json({ error: "Forbidden" }, 403);

  let b;
  try { b = await readJson(req); } catch { return json({ error: "Invalid request" }, 400); }

  if (str(b["bot-field"], 50)) return json({ ok: true }); // honeypot: pretend success

  const name = str(b.name, 100), contact = str(b.contact, 120), message = str(b.message, 2000);
  if (name.length < 2 || !contactOk(contact) || message.length < 5)
    return json({ error: "Please check your name, contact and message." }, 422);

  if (await limited(clientIp(req, ctx), "enquiry", 5, 3600))
    return json({ error: "Too many requests. Please call us or use WhatsApp." }, 429);

  const rec = await saveRequest("enquiry", { name, contact, message });
  await notify(rec);
  return json({ ok: true });
};
