import { createHmac, createHash, timingSafeEqual, randomUUID } from "node:crypto";
import { getStore } from "@netlify/blobs";

// Keep in sync with ROOMS / guest options in src/data.js
export const ROOM_NAMES = ["Standard Room", "Deluxe Room", "Suite"];
export const GUESTS = ["1 guest", "2 guests", "3 guests", "4 guests", "5+ guests"];
export const STATUSES = ["new", "contacted", "confirmed", "closed"];

export const store = (name) => getStore({ name, consistency: "strong" });

export const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store", ...headers },
  });

export const clientIp = (req, ctx) =>
  ctx?.ip || req.headers.get("x-nf-client-connection-ip") || "unknown";

// Rejects cross-site browser posts. Same-origin and non-browser clients pass.
export function sameOrigin(req) {
  const o = req.headers.get("origin");
  if (!o) return true;
  try { return new URL(o).host === new URL(req.url).host; } catch { return false; }
}

export async function readJson(req, maxBytes = 10_000) {
  const text = await req.text();
  if (text.length > maxBytes) throw new Error("too large");
  return JSON.parse(text);
}

export const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export const contactOk = (c) => {
  const digits = c.replace(/\D/g, "");
  return /^\S+@\S+\.\S+$/.test(c) || (digits.length >= 7 && digits.length <= 15);
};

// Simple fixed-window limiter (not atomic, fine for a hotel site).
export async function limited(ip, bucket, max, windowSec) {
  const s = store("ratelimit");
  const slot = Math.floor(Date.now() / (windowSec * 1000));
  const key = `${bucket}-${ip.replace(/[^a-zA-Z0-9]/g, "_")}-${slot}`;
  const n = Number(await s.get(key)) || 0;
  if (n >= max) return true;
  await s.set(key, String(n + 1));
  return false;
}

export async function saveRequest(type, data) {
  const id = `${Date.now()}-${randomUUID().replace(/-/g, "").slice(0, 8)}`;
  const rec = { id, type, status: "new", note: "", createdAt: new Date().toISOString(), ...data };
  await store("requests").setJSON(id, rec);
  return rec;
}

// Best-effort alerts. Never throws, never blocks the guest's response on failure.
export async function notify(rec) {
  const lines = [
    rec.type === "booking" ? "New booking request" : "New enquiry",
    `Name: ${rec.name}`,
    `Contact: ${rec.contact}`,
    ...(rec.type === "booking"
      ? [`Room: ${rec.room}`, `Check-in: ${rec.cin || "flexible"}`, `Check-out: ${rec.cout || "flexible"}`, `Guests: ${rec.guests}`]
      : [`Message: ${rec.message}`]),
  ];
  const text = lines.join("\n");
  const jobs = [];
  const e = process.env;
  if (e.TELEGRAM_BOT_TOKEN && e.TELEGRAM_CHAT_ID) {
    jobs.push(fetch(`https://api.telegram.org/bot${e.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: e.TELEGRAM_CHAT_ID, text }),
    }));
  }
  if (e.RESEND_API_KEY && e.MAIL_FROM && e.NOTIFY_EMAIL) {
    jobs.push(fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${e.RESEND_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({ from: e.MAIL_FROM, to: [e.NOTIFY_EMAIL], subject: lines[0], text }),
    }));
  }
  await Promise.allSettled(jobs);
}

/* ---------- admin sessions (signed cookie, no deps) ---------- */
const sig = (p) => createHmac("sha256", process.env.SESSION_SECRET || "").update(p).digest("base64url");

export function makeToken() {
  const p = Buffer.from(JSON.stringify({ exp: Date.now() + 12 * 3600_000 })).toString("base64url");
  return `${p}.${sig(p)}`;
}

export function validToken(t) {
  if (!t || !process.env.SESSION_SECRET) return false;
  const [p, s] = t.split(".");
  if (!p || !s) return false;
  const a = Buffer.from(s), b = Buffer.from(sig(p));
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  try { return JSON.parse(Buffer.from(p, "base64url").toString()).exp > Date.now(); } catch { return false; }
}

export function passwordOk(pw) {
  const want = process.env.ADMIN_PASSWORD;
  if (!want || typeof pw !== "string") return false;
  const h = (x) => createHash("sha256").update(x).digest();
  return timingSafeEqual(h(pw), h(want));
}

export const isAdmin = (req) => {
  const m = (req.headers.get("cookie") || "").match(/(?:^|;\s*)adila_admin=([^;]+)/);
  return validToken(m && m[1]);
};

export const cookie = (value, maxAge) =>
  `adila_admin=${value}; Path=/api/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`;
