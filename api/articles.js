export default async function handler(req, res) {
  const upstream = new URL("https://zevara-6upromftd-winerwinn.vercel.app/api/articles");
  for (const [key, value] of Object.entries(req.query || {})) {
    if (typeof value === "string" && value) upstream.searchParams.set(key, value);
  }
  try {
    const response = await fetch(upstream.toString(), { headers: { accept: "application/json" } });
    const body = await response.text();
    res.status(response.status);
    res.setHeader("content-type", response.headers.get("content-type") || "application/json");
    res.setHeader("cache-control", "s-maxage=60, stale-while-revalidate=300");
    return res.send(body);
  } catch {
    return res.status(502).json({ error: "The Zevara article service is temporarily unavailable." });
  }
}
