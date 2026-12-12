import { getStore } from "@netlify/blobs";
import { validateBallot } from "../lib/tally.mjs";
import { json } from "../lib/auth.mjs";

export default async (req) => {
  if (req.method !== "POST") return json({ error: "Método no permitido." }, 405);
  let ballot;
  try { ballot = await req.json(); } catch { return json({ error: "Voto inválido." }, 400); }
  const err = validateBallot(ballot);
  if (err) return json({ error: err }, 400);
  const store = getStore({ name: "votes", consistency: "strong" });
  // One ballot per person: voting again replaces the earlier ballot.
  await store.setJSON(encodeURIComponent(ballot.voter), { voter: ballot.voter, votes: ballot.votes, at: Date.now() });
  return json({ ok: true });
};

export const config = { path: "/api/vote" };
