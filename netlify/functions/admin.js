import { json, sameOrigin, readJson, str, store, isAdmin, makeToken, passwordOk, cookie, limited, clientIp, ROOM_NAMES, STATUSES } from "./_lib.js";

export const config = { path: "/api/admin/*" };

const ID = /^\d+-[a-f0-9]{8}$/;

export default async (req, ctx) => {
  if (!sameOrigin(req)) return json({ error: "Forbidden" }, 403);
  const path = new URL(req.url).pathname.replace(/^\/api\/admin\/?/, "").replace(/\/$/, "");
  const [route, id] = path.split("/");

  /* login / logout */
  if (route === "login" && req.method === "POST") {
    if (await limited(clientIp(req, ctx), "login", 5, 900)) return json({ error: "Too many attempts. Try later." }, 429);
    let b; try { b = await readJson(req, 1000); } catch { return json({ error: "Invalid request" }, 400); }
    if (!process.env.ADMIN_PASSWORD || !process.env.SESSION_SECRET) return json({ error: "Server not configured" }, 500);
    if (!passwordOk(b.password)) return json({ error: "Wrong password" }, 401);
    return json({ ok: true }, 200, { "set-cookie": cookie(makeToken(), 12 * 3600) });
  }
  if (route === "logout" && req.method === "POST") return json({ ok: true }, 200, { "set-cookie": cookie("", 0) });

  if (!isAdmin(req)) return json({ error: "Unauthorized" }, 401);

  const requests = store("requests");

  /* list requests */
  if (route === "requests" && !id && req.method === "GET") {
    const { blobs } = await requests.list();
    const items = await Promise.all(blobs.slice(-500).map((b) => requests.get(b.key, { type: "json" })));
    return json(items.filter(Boolean).sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
  }

  /* update / delete one request */
  if (route === "requests" && id) {
    if (!ID.test(id)) return json({ error: "Bad id" }, 400);
    const rec = await requests.get(id, { type: "json" });
    if (!rec) return json({ error: "Not found" }, 404);

    if (req.method === "PATCH") {
      let b; try { b = await readJson(req, 3000); } catch { return json({ error: "Invalid request" }, 400); }
      if (b.status !== undefined) {
        if (!STATUSES.includes(b.status)) return json({ error: "Bad status" }, 422);
        rec.status = b.status;
      }
      if (b.note !== undefined) rec.note = str(b.note, 1000);
      rec.updatedAt = new Date().toISOString();
      await requests.setJSON(id, rec);
      return json(rec);
    }
    if (req.method === "DELETE") {
      await requests.delete(id);
      return json({ ok: true });
    }
  }

  /* room prices */
  if (route === "rooms") {
    const settings = store("settings");
    if (req.method === "GET") return json((await settings.get("rooms", { type: "json" })) || {});
    if (req.method === "PUT") {
      let b; try { b = await readJson(req, 2000); } catch { return json({ error: "Invalid request" }, 400); }
      const out = {};
      for (const name of ROOM_NAMES) {
        const v = b.rooms?.[name];
        if (v === null || v === undefined || v === "") { out[name] = null; continue; }
        const n = Number(v);
        if (!Number.isInteger(n) || n < 1 || n > 10_000_000) return json({ error: `Invalid price for ${name}` }, 422);
        out[name] = n;
      }
      await settings.setJSON("rooms", out);
      return json(out);
    }
  }

  return json({ error: "Not found" }, 404);
};
