// Vercel serverless function: GET /api/standings
// Keeps the API-Football key secret and caches the response for 1 hour,
// so the free plan (100 requests/day) is never exhausted by visitors.
// Env vars:
//   API_FOOTBALL_KEY  required
//   LEAGUE_ID         Algeria Ligue 1 id. Verify with GET /leagues?country=Algeria
//   SEASON            start year of the season, e.g. 2026 for 2026/2027
export default async function handler(req, res) {
  const league = process.env.LEAGUE_ID || "186";
  const season = process.env.SEASON || "2026";
  try {
    const r = await fetch(
      `https://v3.football.api-sports.io/standings?league=${league}&season=${season}`,
      { headers: { "x-apisports-key": process.env.API_FOOTBALL_KEY } }
    );
    const data = await r.json();
    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
    res.status(r.ok ? 200 : 502).json(data);
  } catch (e) {
    res.status(502).json({ error: "upstream_unavailable" });
  }
}
