import { getStore } from "@netlify/blobs";
import { tally } from "../lib/tally.mjs";
import { pinOk, json } from "../lib/auth.mjs";

export default async (req) => {
  if (!pinOk(req)) return json({ error: "PIN incorrecto." }, 401);
  const store = getStore({ name: "votes", consistency: "strong" });
  const { blobs } = await store.list();

  if (req.method === "DELETE") {
    await Promise.all(blobs.map((b) => store.delete(b.key)));
    return json({ ok: true, deleted: blobs.length });
  }

  const ballots = (await Promise.all(blobs.map((b) => store.get(b.key, { type: "json" })))).filter(Boolean);
  return json(tally(ballots));
};

export const config = { path: "/api/results" };
