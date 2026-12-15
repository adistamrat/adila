import { json, store } from "./_lib.js";

export const config = { path: "/api/rooms" };

// Public: { "Standard Room": 2500, "Suite": null, ... }. Missing = use data.js default.
export default async () => {
  const rooms = (await store("settings").get("rooms", { type: "json" })) || {};
  return json(rooms, 200, { "cache-control": "public, max-age=60" });
};
