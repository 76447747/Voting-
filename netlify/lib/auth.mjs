export function pinOk(req) {
  const pin = process.env.RESULTS_PIN || "posada2026";
  return req.headers.get("x-pin") === pin;
}
export const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
