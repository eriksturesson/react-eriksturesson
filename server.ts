import express, { Request, Response, NextFunction } from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import path from "path";

// Statiska filer (JS-chunks, bilder, PDF:er, fonter m.m.) ska inte räknas mot
// limiten - en enda sidladdning kan göra 20-40 sådana requests, vilket annars
// gjorde att man fick 429 efter bara ett par sidbesök. /health undantas också
// eftersom övervakningstjänster (t.ex. Uptime Kuma) pollar den regelbundet.
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minuter
  max: 300, // Max 300 dokument-/navigeringsrequests per IP per 15 min
  message: "För många requests – försök igen senare.",
});

const app = express();
const port = process.env.PORT || 3009; // fallback till 3009 om env variabel saknas
const distPath = path.join(__dirname, "..", "dist");
app.set("trust proxy", 1);
app.use(
  helmet({
    contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: [
        "'self'",
        "https://static.cloudflareinsights.com", // Cloudflare Insights
        "https://img.shields.io", // Shields.io
        "https://shields.io", // ibland shields.io kan behövas
        "https://www.googletagmanager.com", // GTM laddar in ytterligare scripts (GA4 m.m.)
        // Cookiebot (CMP, taggad via GTM) - officiell CSP-rekommendation från
        // Cookiebot listar både .com och .eu. Den här sajten träffar i dag bara
        // .com (consent.cookiebot.com + consentcdn.cookiebot.com, verifierat via
        // performance.getEntriesByType("resource") på eriksturesson.se), men
        // Cookiebot flyttar EU-kunder till consentcdn.cookiebot.eu i vissa
        // konfigurationer och *.cookiebot.com matchar inte .eu. Raden är alltså
        // förebyggande, inte en bugfix.
        "https://*.cookiebot.com",
        "https://*.cookiebot.eu",
        // De två inline-scripten i index.html (Consent Mode default + GTM-bootstrap).
        // Hash istället för 'unsafe-inline' - måste uppdateras om scriptens
        // innehåll ändras (se index.html:s <head>).
        "'sha256-dSnkGkMGlYXxDN8GEc0fSJVZzgkTLU91LHpMw3z4w+M='",
        "'sha256-gnVyfFP8juV6nBVgFjcPSSIdKjCg+hJZzFFyf/YqHyU='",
      ],
      // Lägg till andra directives som styleSrc, imgSrc, connectSrc, etc om du behöver
      styleSrc: [
        "'self'",
        "'unsafe-inline'",
        "https://img.shields.io",
        "https://*.cookiebot.com",
        "https://*.cookiebot.eu",
      ],
      imgSrc: [
        "'self'",
        "https://img.shields.io",
        "data:",
        "https://*.cookiebot.com",
        "https://*.cookiebot.eu",
        // GTM skickar sin telemetri som en bild mot /td?id=... - utan den här
        // raden blockeras varje sidvisning med ett CSP-fel i konsolen.
        "https://www.googletagmanager.com",
      ],
      connectSrc: [
        "'self'",
        "https://www.googletagmanager.com",
        "https://static.cloudflareinsights.com",
        "https://*.cookiebot.com",
        "https://*.cookiebot.eu",
        "https://*.google-analytics.com", // GA4 mätpunkter (skickas även med nekat samtycke - modelling, inte cookies, det är hela poängen med Consent Mode v2)
        "https://*.analytics.google.com",
      ],
      // Cookiebots banner renderas i en iframe från consentcdn.cookiebot.com/.eu
      frameSrc: ["'self'", "https://*.cookiebot.com", "https://*.cookiebot.eu"],
    },
    },
    hsts: { maxAge: 31536000, includeSubDomains: true },
    referrerPolicy: { policy: "strict-origin-when-cross-origin" },
  }),
);
app.use((_req, res, next) => {
  res.setHeader("Permissions-Policy", "geolocation=(), microphone=(), camera=()");
  next();
});

// The application serves only GET/HEAD. Do not consume arbitrary request bodies.
app.use((req, res, next) => {
  const hasBody = req.headers["transfer-encoding"] !== undefined ||
    (req.headers["content-length"] !== undefined && Number(req.headers["content-length"]) !== 0);
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.set("Allow", "GET, HEAD");
    if (hasBody) res.set("Connection", "close");
    return res.status(405).send("Method not allowed");
  }
  if (hasBody) return res.set("Connection", "close").status(400).send("Request body not allowed");
  next();
});

// Keep health independent of static files and intermediary caching.
app.get("/health", (_req: Request, res: Response) => {
  res.set("Cache-Control", "no-store").status(200).json({ ok: true });
});

// Actual static files are exempt, not arbitrary URLs ending in a file extension.
app.use(express.static(distPath, { dotfiles: "deny", index: false, redirect: false }));
app.use(limiter);

app.get("*", (req: Request, res: Response) => {
  // Existing files have already been served by express.static.
  // Do not return successful HTML for a missing or ignored asset.
  let requestedPath: string;
  try {
    requestedPath = decodeURIComponent(req.path);
  } catch {
    return res.status(400).send("Bad request");
  }
  if (requestedPath.includes(".") || requestedPath === "/assets" || requestedPath.startsWith("/assets/")) {
    return res.status(404).send("Not found");
  }
  res.sendFile(path.join(distPath, "index.html"));
});

// Static/navigation endpoints do not consume request bodies. Do not expose
// Express's default error stack or log raw request-derived error objects.
app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
  if (res.headersSent) {
    return next(new Error("Response interrupted"));
  }
  if (err instanceof URIError) {
    return res.status(400).send("Bad request");
  }
  console.error("Static server request failed");
  return res.status(500).send("Internal server error");
});

const listenPort = Number(port);
const server = app.listen(listenPort, "0.0.0.0", () => {
  console.log(`Server running on http://0.0.0.0:${listenPort}`);
});
server.requestTimeout = 10_000;
server.headersTimeout = 5_000;
// Reject 100-continue at the headers, instead of inviting an upload.
server.on("checkContinue", (_req, res) => {
  res.writeHead(417, { "Connection": "close", "Cache-Control": "no-store", "Content-Type": "text/plain; charset=utf-8", "X-Content-Type-Options": "nosniff" });
  res.end("Expectation failed");
});
