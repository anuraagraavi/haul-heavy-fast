const fs = require("fs");
const path = require("path");
const Prerenderer = require("@prerenderer/prerenderer");
const PuppeteerRenderer = require("@prerenderer/renderer-puppeteer");

const ROOT = path.resolve(__dirname, "..");
const DIST_DIR = path.join(ROOT, "dist");
const SITE_URL = "https://heavytowpro.com";

// Must stay in sync with index.html shell defaults.
const SHELL_TITLE = "Heavy Haulers | 24/7 Towing & Recovery in the San Francisco Bay Area";
const SHELL_DESCRIPTION =
  "Light, medium and heavy duty towing and recovery across the Bay Area and Stockton, with flatbed transport for EVs and eight dispatch hubs. Call (650) 881-2400, 24/7.";

const DEFAULT_META = {
  title: SHELL_TITLE,
  description: SHELL_DESCRIPTION,
};

const HOMEPAGE_ONLY_TITLES = new Set([
  SHELL_TITLE,
  "Heavy Haulers San Francisco - 24/7 Towing & Recovery | Bay Area",
  "Heavy Haulers - Professional Towing Services | San Francisco Bay Area",
  "Heavy Haulers San Francisco - Professional Towing & Recovery Services | Bay Area 24/7",
  "Heavy Haulers | Towing & Recovery in the San Francisco Bay Area",
]);

function toTitleFromSlug(slug) {
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function routeMeta(route) {
  const canonical = route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}`;
  if (route.startsWith("/blog/")) {
    const slug = route.replace("/blog/", "");
    const topic = toTitleFromSlug(slug);
    return {
      title: `${topic} | Heavy Haulers Blog`,
      description: `Read Heavy Haulers' ${topic.toLowerCase()} guide for Bay Area towing, emergency response, and roadside best practices.`,
      canonical,
    };
  }
  if (route.startsWith("/towing-")) {
    const city = toTitleFromSlug(route.replace("/towing-", ""));
    return {
      title: `${city} Towing Services | Heavy Haulers`,
      description: `24/7 towing and emergency roadside assistance in ${city}. Fast dispatch, transparent pricing, and professional service.`,
      canonical,
    };
  }

  const page = route === "/" ? "Home" : toTitleFromSlug(route.replace(/^\//, ""));
  return {
    title: route === "/" ? DEFAULT_META.title : `${page} | Heavy Haulers`,
    description: DEFAULT_META.description,
    canonical,
  };
}

function insertTagIfMissing(html, pattern, replacement) {
  return pattern.test(html) ? html : html.replace("</head>", `    ${replacement}\n  </head>`);
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function escapeHtmlAttr(str) {
  return str.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

function extractMetaContent(html, attr, value) {
  // Attribute values are double quoted in Vite and Helmet output; an apostrophe inside
  // the text (e.g. "Heavy Haulers'") must not end the match.
  const pattern = new RegExp(
    `<meta[^>]*${attr}="${value}"[^>]*content="([^"]*)"[^>]*>|<meta[^>]*content="([^"]*)"[^>]*${attr}="${value}"[^>]*>`,
    "i",
  );
  const match = html.match(pattern);
  return match ? decodeHtmlEntities((match[1] || match[2] || "").trim()) : "";
}

function replaceTitle(html, title) {
  return html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlAttr(title)}</title>`);
}

function replaceMetaDescription(html, description) {
  const tag = `<meta name="description" content="${escapeHtmlAttr(description)}">`;
  if (/<meta\s+name="description"[^>]*>/i.test(html)) {
    return html.replace(/<meta\s+name="description"[^>]*>/i, tag);
  }
  return html.replace("</head>", `    ${tag}\n  </head>`);
}

function resolveEffectiveMeta(html, route) {
  const fallback = routeMeta(route);
  const ogTitle = extractMetaContent(html, "property", "og:title");
  const ogDescription = extractMetaContent(html, "property", "og:description");

  // Prefer what the page itself rendered (its <title> and Helmet description), then og:*, then the slug fallback.
  const renderedTitle = decodeHtmlEntities(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? "");
  const renderedDescription = extractMetaContent(html, "name", "description");
  const isShellTitle = (t) => !t || HOMEPAGE_ONLY_TITLES.has(t) || t === SHELL_TITLE;
  const title = !isShellTitle(renderedTitle)
    ? renderedTitle
    : !isShellTitle(ogTitle)
      ? ogTitle
      : fallback.title;
  const description =
    renderedDescription && renderedDescription !== SHELL_DESCRIPTION
      ? renderedDescription
      : ogDescription && ogDescription !== SHELL_DESCRIPTION
        ? ogDescription
        : fallback.description;

  return { ...fallback, title, description };
}

function sitemapRoutes() {
  const sitemapPath = path.join(ROOT, "public", "sitemap.xml");
  if (!fs.existsSync(sitemapPath)) {
    return ["/", "/thank-you"];
  }
  const xml = fs.readFileSync(sitemapPath, "utf8");
  const matches = [...xml.matchAll(/<loc>\s*https:\/\/heavytowpro\.com([^<]*)<\/loc>/gi)];
  const parsed = matches
    .map((m) => (m[1] && m[1].trim() ? m[1].trim() : "/"))
    .filter(Boolean);
  // Routes that should always ship as static HTML even if excluded from sitemap.
  // Example: /thank-you should be noindex but must reliably include the noindex tag.
  const always = ["/thank-you"];
  return Array.from(new Set([...parsed, ...always]));
}

function resolvePrerenderPaths(allPaths) {
  const requested = process.env.PRERENDER_ROUTES?.split(",").map((x) => x.trim()).filter(Boolean);
  if (requested && requested.length > 0) {
    const requestedSet = new Set(requested);
    const filtered = allPaths.filter((route) => requestedSet.has(route));
    return filtered.length > 0 ? filtered : allPaths;
  }

  const limitRaw = process.env.PRERENDER_ROUTE_LIMIT;
  if (!limitRaw) {
    return allPaths;
  }
  const limit = Number.parseInt(limitRaw, 10);
  if (!Number.isFinite(limit) || limit <= 0) {
    return allPaths;
  }
  return allPaths.slice(0, limit);
}

function prerenderConsoleHandler(route, message) {
  const level = message.type();
  if (level === "error" || level === "warning") {
    console.log(`[prerender:${route}] console.${level}: ${message.text()}`);
  }
}

function createRenderer() {
  const waitMode = process.env.PRERENDER_WAIT_MODE === "event"
    ? "event"
    : process.env.PRERENDER_WAIT_MODE === "element"
      ? "element"
      : "time";
  const skipThirdPartyRequests = process.env.PRERENDER_SKIP_THIRD_PARTY === "true";
  const renderAfterSelector = process.env.PRERENDER_RENDER_AFTER_SELECTOR || "#root > *";
  const injectProperty = "__PRERENDER_INJECTED";
  const inject = { diagnostics: true };
  const launchOptions = {
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"],
    ...(process.env.PUPPETEER_EXECUTABLE_PATH
      ? { executablePath: process.env.PUPPETEER_EXECUTABLE_PATH }
      : {}),
  };

  if (waitMode === "event") {
    return new PuppeteerRenderer({
      renderAfterDocumentEvent: "prerender-ready",
      injectProperty,
      inject,
      maxConcurrentRoutes: 4,
      skipThirdPartyRequests,
      consoleHandler: prerenderConsoleHandler,
      launchOptions,
    });
  }

  if (waitMode === "element") {
    return new PuppeteerRenderer({
      renderAfterElementExists: renderAfterSelector,
      injectProperty,
      inject,
      maxConcurrentRoutes: 4,
      skipThirdPartyRequests,
      consoleHandler: prerenderConsoleHandler,
      launchOptions,
    });
  }

  return new PuppeteerRenderer({
    renderAfterTime: Number.parseInt(process.env.PRERENDER_WAIT_MS || "6000", 10),
    injectProperty,
    inject,
    maxConcurrentRoutes: 4,
    skipThirdPartyRequests,
    consoleHandler: prerenderConsoleHandler,
    launchOptions,
  });
}

const MISSING_HELMET = new Set();

function postProcess(renderedRoute) {
  const route = renderedRoute.originalRoute;
  const meta = resolveEffectiveMeta(renderedRoute.html, route);
  if (route !== "/" && meta.title === routeMeta(route).title) {
    MISSING_HELMET.add(route);
  }
  let html = renderedRoute.html;

  const titlePattern = /<title>([\s\S]*?)<\/title>/i;
  const currentTitle = decodeHtmlEntities(html.match(titlePattern)?.[1]?.trim() ?? "");
  const currentDescription = extractMetaContent(html, "name", "description");

  if (route === "/") {
    if (!currentTitle) {
      html = replaceTitle(html, meta.title);
    }
    if (!currentDescription) {
      html = replaceMetaDescription(html, meta.description);
    }
  } else {
    html = replaceTitle(html, meta.title);
    html = replaceMetaDescription(html, meta.description);
  }
  if (route === "/") {
    // dist/index.html is also the hosting fallback for every unknown URL, so it must not
    // carry a homepage canonical or og:url. The homepage adds its own at runtime via Helmet.
    html = html
      .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, "")
      .replace(/<meta\s+property="og:url"[^>]*>\s*/gi, "");
  } else {
    html = insertTagIfMissing(
      html,
      /<link\s+rel="canonical"[^>]*>/i,
      `<link rel="canonical" href="${meta.canonical}">`,
    );
  }
  html = insertTagIfMissing(
    html,
    /<meta\s+property="og:title"[^>]*>/i,
    `<meta property="og:title" content="${meta.title}">`,
  );
  html = insertTagIfMissing(
    html,
    /<meta\s+property="og:description"[^>]*>/i,
    `<meta property="og:description" content="${meta.description}">`,
  );
  if (route !== "/") {
    html = insertTagIfMissing(
      html,
      /<meta\s+property="og:url"[^>]*>/i,
      `<meta property="og:url" content="${meta.canonical}">`,
    );
  }
  html = insertTagIfMissing(
    html,
    /<meta\s+property="og:type"[^>]*>/i,
    `<meta property="og:type" content="website">`,
  );

  // Where Helmet rendered its own tag (data-rh), drop the static duplicate so crawlers see one.
  for (const [sel, rx] of [
    ['name="description"', /<meta\s+name="description"(?![^>]*data-rh)[^>]*>\s*/gi],
    ['rel="canonical"', /<link\s+rel="canonical"(?![^>]*data-rh)[^>]*>\s*/gi],
    ['property="og:url"', /<meta\s+property="og:url"(?![^>]*data-rh)[^>]*>\s*/gi],
    ['property="og:title"', /<meta\s+property="og:title"(?![^>]*data-rh)[^>]*>\s*/gi],
    ['property="og:description"', /<meta\s+property="og:description"(?![^>]*data-rh)[^>]*>\s*/gi],
  ]) {
    const helmetTag = new RegExp(`<(meta|link)[^>]*${sel}[^>]*data-rh|<(meta|link)[^>]*data-rh[^>]*${sel}`, "i");
    if (helmetTag.test(html)) html = html.replace(rx, "");
  }

  // Strip external tracking scripts only. Do not use [\s\S]*? across tags — it can match
  // from an inline <script> that contains a gtag URL string literal to the next </script>,
  // deleting the Vite module bundle.
  html = html
    .replace(
      /<script\b[^>]*\bsrc\s*=\s*["']https:\/\/googleads\.g\.doubleclick\.net\/pagead\/[^"']*["'][^>]*><\/script>/gi,
      "",
    )
    .replace(
      /<script\b[^>]*\bsrc\s*=\s*["']https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=AW-[^"']*["'][^>]*><\/script>/gi,
      "",
    );

  if (
    !/<script[^>]*type=["']module["'][^>]*src=["']\/assets\/[^"']+\.js["'][^>]*><\/script>/i.test(html)
  ) {
    throw new Error(
      `[prerender] Module bundle <script> missing after post-process for route ${renderedRoute.originalRoute}`,
    );
  }

  if (html.includes('<div id="root"></div>')) {
    console.warn(`[prerender] Empty root capture for route: ${renderedRoute.originalRoute}`);
  }

  renderedRoute.html = html;
  return renderedRoute;
}

async function runPrerender() {
  if (process.env.DISABLE_PRERENDER === "true") {
    console.log("[prerender] Skipped (DISABLE_PRERENDER=true).");
    return true;
  }

  const strict = process.env.PRERENDER_STRICT !== "false";
  const routes = resolvePrerenderPaths(sitemapRoutes());
  let prerenderer = null;

  try {
    prerenderer = new Prerenderer({
      staticDir: DIST_DIR,
      outputDir: DIST_DIR,
      routes,
      postProcess,
      renderer: createRenderer(),
    });

    console.log(`[prerender] Starting ${routes.length} route(s).`);
    await prerenderer.initialize();

    const renderedRoutes = await prerenderer.renderRoutes(routes);
    const processed = renderedRoutes.map((r) => postProcess(r));
    await Promise.all(
      processed.map((route) => {
        const outputPath = route.outputPath || path.join(DIST_DIR, route.route, "index.html");
        fs.mkdirSync(path.dirname(outputPath), { recursive: true });
        fs.writeFileSync(outputPath, route.html.trim(), "utf8");
      }),
    );
    if (MISSING_HELMET.size) {
      console.warn(`[prerender] ${MISSING_HELMET.size} route(s) captured without their own Helmet title (fallback used): ${[...MISSING_HELMET].join(", ")}`);
    }
    console.log("[prerender] Completed.");
    return true;
  } catch (err) {
    const msg = err && typeof err === "object" && "message" in err ? err.message : String(err);
    if (typeof msg === "string" && msg.includes("[prerender] Module bundle")) {
      console.error("[prerender] Invalid post-process output:", err);
      process.exit(1);
    }
    if (strict) {
      console.error("[prerender] Failed (strict mode), aborting build:", msg);
      process.exit(1);
    }
    console.warn("[prerender] Failed, continuing without prerendered HTML (PRERENDER_STRICT=false):", msg);
    return true;
  } finally {
    if (prerenderer) {
      await Promise.race([
        Promise.resolve()
          .then(() => prerenderer.destroy())
          .catch((destroyErr) => {
            console.warn("[prerender] destroy() warning:", destroyErr);
          }),
        new Promise((resolve) => setTimeout(resolve, 2000)),
      ]);
    }
  }
}

runPrerender()
  .then((ok) => {
    if (ok) {
      process.exit(0);
    }
  })
  .catch((err) => {
    console.error("[prerender] Failed:", err);
    process.exit(1);
  });
