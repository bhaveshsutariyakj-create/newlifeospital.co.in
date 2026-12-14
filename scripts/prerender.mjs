import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrOutDir = path.join(rootDir, "dist-ssr");

const escapeAttr = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const injectSeoAndHtml = (template, renderedHtml, seo) => {
  let out = template;

  out = out.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(seo.title)}</title>`
  );

  out = out.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeAttr(seo.canonicalUrl)}" />`
  );

  out = out.replace(
    /<meta\s+name="description"[\s\S]*?content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeAttr(seo.description)}" />`
  );

  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeAttr(seo.title)}" />`
  );

  out = out.replace(
    /<meta\s+property="og:description"[\s\S]*?content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeAttr(seo.description)}" />`
  );

  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeAttr(seo.canonicalUrl)}" />`
  );

  out = out.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${escapeAttr(seo.ogImage)}" />`
  );

  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeAttr(seo.title)}" />`
  );

  out = out.replace(
    /<meta\s+name="twitter:description"[\s\S]*?content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeAttr(seo.description)}" />`
  );

  out = out.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${escapeAttr(seo.ogImage)}" />`
  );

  if (seo.jsonLd) {
    const safeJson = JSON.stringify(seo.jsonLd).replace(/<\/script/gi, "<\\/script");
    const pageLdTag = `  <script type="application/ld+json" data-page-seo-ld="true">${safeJson}</script>\n`;
    out = out.replace("</head>", `${pageLdTag}</head>`);
  }

  out = out.replace(
    /<div id="root"><\/div>/,
    `<div id="root">${renderedHtml}</div>`
  );

  return out;
};

async function runPrerender() {
  const templatePath = path.join(distDir, "index.html");
  if (!fs.existsSync(templatePath)) {
    console.error("[prerender] dist/index.html not found; skipping prerender.");
    return;
  }

  const template = fs.readFileSync(templatePath, "utf-8");

  try {
    await build({
      root: rootDir,
      logLevel: "silent",
      build: {
        ssr: path.join(rootDir, "src", "entry-server.tsx"),
        outDir: ssrOutDir,
        emptyOutDir: true,
        rollupOptions: {
          output: {
            format: "es",
            entryFileNames: "entry-server.mjs",
          },
        },
      },
    });

    const serverEntryPath = path.join(ssrOutDir, "entry-server.mjs");
    const serverModule = await import(pathToFileURL(serverEntryPath).href);
    const { render, PRERENDER_ROUTES } = serverModule;

    console.log("\n[prerender] Static HTML pre-rendering results:");
    for (const route of PRERENDER_ROUTES) {
      try {
        const { html, seo } = render(route);
        if (!html || html.trim().length === 0) {
          throw new Error("Empty rendered output");
        }
        const finalHtml = injectSeoAndHtml(template, html, seo);
        const outputFile =
          route === "/"
            ? path.join(distDir, "index.html")
            : path.join(distDir, `${route.replace(/^\/+/, "")}.html`);

        fs.mkdirSync(path.dirname(outputFile), { recursive: true });
        fs.writeFileSync(outputFile, finalHtml, "utf-8");
        console.log(`  ${route} -> prerendered OK`);
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        console.warn(`  ${route} -> fallback (${msg})`);
      }
    }
    console.log("");
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn(`[prerender] SSR bundle failed; keeping SPA fallback for all routes (${msg})`);
  } finally {
    if (fs.existsSync(ssrOutDir)) {
      fs.rmSync(ssrOutDir, { recursive: true, force: true });
    }
  }
}

runPrerender();
