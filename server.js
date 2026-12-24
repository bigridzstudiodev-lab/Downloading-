const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "20kb" }));
app.use(rateLimit({ windowMs: 60_000, limit: 30 }));
app.use(express.static(path.join(__dirname, "public")));

const PLATFORMS = {
  tiktok: ["tiktok.com"],
  instagram: ["instagram.com"],
  facebook: ["facebook.com", "fb.watch"],
  youtube: ["youtube.com", "youtu.be"],
  x: ["x.com", "twitter.com"],
  pinterest: ["pinterest.com", "pin.it"]
};

function detectPlatform(raw) {
  let url;
  try { url = new URL(raw); } catch { return null; }
  if (!["http:", "https:"].includes(url.protocol)) return null;
  const host = url.hostname.toLowerCase().replace(/^www\./, "");
  for (const [name, domains] of Object.entries(PLATFORMS)) {
    if (domains.some(d => host === d || host.endsWith("." + d))) return name;
  }
  return null;
}

app.post("/api/inspect", (req, res) => {
  const link = String(req.body?.url || "").trim();
  const platform = detectPlatform(link);
  if (!platform) return res.status(400).json({ error: "Enter a valid link from a supported platform." });
  res.json({ platform, status: "recognized", message: "Link recognized. Connect an authorized provider to retrieve media." });
});

app.post("/api/download", async (req, res) => {
  const link = String(req.body?.url || "").trim();
  const platform = detectPlatform(link);
  if (!platform) return res.status(400).json({ error: "Unsupported or invalid URL." });

  // Intentionally no scraper or access-control bypass is included.
  // Add a licensed/official provider adapter here for content you own or are
  // authorized to download. The adapter should return a short-lived media URL.
  return res.status(501).json({
    error: "A media provider is not configured yet.",
    detail: "Connect an official API or licensed provider for this platform. Private, restricted, or DRM-protected content is not supported.",
    platform
  });
});

app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.listen(PORT, () => console.log(`SocialDownloader running at http://localhost:${PORT}`));
