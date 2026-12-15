import { json, sameOrigin, readJson, str, contactOk, limited, saveRequest, notify, clientIp, ROOM_NAMES, GUESTS } from "./_lib.js";

export const config = { path: "/api/booking" };

const isDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));

export default async (req, ctx) => {
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405, { allow: "POST" });
  if (!sameOrigin(req)) return json({ error: "Forbidden" }, 403);

  let b;
  try { b = await readJson(req); } catch { return json({ error: "Invalid request" }, 400); }

  if (str(b["bot-field"], 50)) return json({ ok: true });

  const name = str(b.name, 100), contact = str(b.contact, 120);
  const room = str(b.room, 40), guests = str(b.guests, 20);
  const cin = str(b.cin, 10), cout = str(b.cout, 10);

  if (name.length < 2 || !contactOk(contact)) return json({ error: "Please enter your name and a phone or email." }, 422);
  if (!ROOM_NAMES.includes(room) || !GUESTS.includes(guests)) return json({ error: "Invalid room or guests." }, 422);
  if ((cin && !isDate(cin)) || (cout && !isDate(cout))) return json({ error: "Invalid dates." }, 422);
  if (cin && cout && cout <= cin) return json({ error: "Check-out must be after check-in." }, 422);
  if (cin && cin < new Date().toISOString().slice(0, 10)) return json({ error: "Check-in is in the past." }, 422);

  if (await limited(clientIp(req, ctx), "booking", 5, 3600))
    return json({ error: "Too many requests. Please call us or use WhatsApp." }, 429);

  const rec = await saveRequest("booking", { name, contact, room, guests, cin, cout });
  await notify(rec);
  return json({ ok: true });
};
