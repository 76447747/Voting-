import { NAMES, CATEGORIES, SKIP } from "../../public/config.js";

// Checks one ballot. Returns an error string, or null when it is valid.
export function validateBallot(ballot) {
  if (!ballot || typeof ballot !== "object") return "Voto inválido.";
  const { voter, votes } = ballot;
  if (!NAMES.includes(voter)) return "Elige tu nombre de la lista.";
  if (!votes || typeof votes !== "object") return "Voto inválido.";
  for (const c of CATEGORIES) {
    const v = votes[c.id];
    if (v === undefined || v === "" || v === SKIP) continue;
    if (!NAMES.includes(v)) return `Nombre inválido en "${c.title}".`;
    if (v === voter) return `No puedes votar por ti en "${c.title}".`;
  }
  return null;
}

// ballots: array of { voter, votes }. Returns the results for the moderator.
export function tally(ballots) {
  const counts = {};
  for (const c of CATEGORIES) counts[c.id] = {};
  for (const b of ballots) {
    for (const c of CATEGORIES) {
      const v = b.votes?.[c.id];
      if (!v || v === SKIP || !NAMES.includes(v) || v === b.voter) continue;
      counts[c.id][v] = (counts[c.id][v] || 0) + 1;
    }
  }

  // One award per person: the strongest remaining win is decided first;
  // a person who already won is passed over and the next one takes it.
  // A tie at the top makes all tied people winners.
  const winners = {};
  const taken = new Set();
  const repeats = new Set();
  const open = new Set(CATEGORIES.map((c) => c.id));
  while (open.size) {
    let pick = null;
    for (const id of open) {
      const best = Math.max(0, ...Object.entries(counts[id]).filter(([n]) => !taken.has(n)).map(([, k]) => k));
      if (!pick || best > pick.best) pick = { id, best };
    }
    open.delete(pick.id);
    if (pick.best === 0) {
      // Everyone with votes here already won something: the top person repeats.
      const all = Object.values(counts[pick.id]);
      const top = all.length ? Math.max(...all) : 0;
      winners[pick.id] = Object.entries(counts[pick.id]).filter(([, k]) => top > 0 && k === top).map(([n]) => n);
      repeats.add(pick.id);
      continue;
    }
    const w = Object.entries(counts[pick.id]).filter(([n, k]) => k === pick.best && !taken.has(n)).map(([n]) => n);
    w.forEach((n) => taken.add(n));
    winners[pick.id] = w;
  }

  const voted = new Set(ballots.map((b) => b.voter));
  return {
    totalVoters: voted.size,
    totalNames: NAMES.length,
    missing: NAMES.filter((n) => !voted.has(n)),
    categories: CATEGORIES.map((c) => {
      const ranked = Object.entries(counts[c.id]).sort((a, b) => b[1] - a[1]).map(([name, votes]) => ({ name, votes }));
      const topCount = ranked[0]?.votes ?? 0;
      const rawTop = ranked.filter((r) => r.votes === topCount).map((r) => r.name);
      const win = winners[c.id];
      const movedFrom = topCount > 0 && !rawTop.some((n) => win.includes(n)) ? rawTop : [];
      const repeat = repeats.has(c.id) && win.length > 0;
      return { id: c.id, title: c.title, part: c.part, winners: win, nominees: ranked.slice(0, 3), movedFrom, repeat };
    }),
  };
}
