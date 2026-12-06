import type { VercelRequest, VercelResponse } from "@vercel/node";
import chromium from "@sparticuz/chromium";
import puppeteer from "puppeteer-core";

export const config = { maxDuration: 60 };

const PROD_HOST = "hamrah-project.vercel.app";

const onVercel = Boolean(process.env.VERCEL) && !process.env.VERCEL_DEV;

// The origin is chosen by the server, never by the caller. Request headers
// (Host / X-Forwarded-Host) are not used anywhere, which closes the SSRF.
const ORIGIN = onVercel
  ? `https://${PROD_HOST}`
  : `http://localhost:${process.env.DEV_PORT ?? "3000"}`;

const ALLOWED_HOSTS = new Set([new URL(ORIGIN).host]);

const SAFE_PATH = /^\/[A-Za-z0-9\-_./]*(\?[A-Za-z0-9\-_=&%.]*)?$/;

// Runs inside the page: keeps only the resume, hides everything else, and
// returns the final content height. Written as a string so this file does not
// need DOM typings.
const ISOLATE_SCRIPT = `
(() => {
  const root = document.querySelector("[data-cv-root]");
  if (!root) return null;

  let current = root;
  while (current && current !== document.documentElement) {
    const parent = current.parentElement;
    if (!parent) break;
    for (const sibling of Array.from(parent.children)) {
      if (sibling === current) continue;
      if (["SCRIPT", "STYLE", "LINK", "HEAD"].includes(sibling.tagName)) continue;
      sibling.style.setProperty("display", "none", "important");
    }
    if (parent !== document.body && parent !== document.documentElement) {
      for (const prop of ["padding", "margin"]) parent.style.setProperty(prop, "0", "important");
      parent.style.setProperty("min-height", "0", "important");
      parent.style.setProperty("height", "auto", "important");
      parent.style.setProperty("overflow", "visible", "important");
    }
    current = parent;
  }

  document.querySelectorAll("[data-cv-hide]").forEach((node) => {
    node.style.setProperty("visibility", "hidden", "important");
  });

  const pick = (el) => getComputedStyle(el).backgroundColor;
  let bg = pick(document.body);
  if (!bg || bg === "rgba(0, 0, 0, 0)" || bg === "transparent") bg = pick(document.documentElement);
  if (!bg || bg === "rgba(0, 0, 0, 0)" || bg === "transparent") bg = "#ffffff";

  const height = Math.ceil(root.getBoundingClientRect().height);
  const style = document.createElement("style");
  style.textContent =
    "@page { margin: 0; } html, body { margin: 0 !important; padding: 0 !important;" +
    " height: " + height + "px !important; overflow: hidden !important; background: " + bg + " !important; }" +
    " * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }";
  document.head.appendChild(style);
  return height;
})()
`;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const { path, width, localStorage, filename } = (req.body ?? {}) as {
    path?: string;
    width?: number;
    localStorage?: Record<string, string>;
    filename?: string;
  };

  if (
    typeof path !== "string" ||
    !SAFE_PATH.test(path) ||
    path.includes("..") ||
    path.startsWith("//")
  ) {
    res.status(400).json({ error: "Invalid path" });
    return;
  }

  // Parse instead of concatenating, then confirm the origin did not change.
  const target = new URL(path, ORIGIN);
  if (target.origin !== ORIGIN) {
    res.status(400).json({ error: "Invalid URL" });
    return;
  }
  const url = target.toString();

  const viewportWidth = Math.min(
    Math.max(Math.round(Number(width) || 1280), 320),
    2400,
  );

  // Only string values are copied into the page's storage.
  const storageEntries: Record<string, string> = {};
  if (localStorage && typeof localStorage === "object") {
    for (const [key, value] of Object.entries(localStorage)) {
      if (typeof value === "string") storageEntries[key] = value;
    }
  }

  const browser = await puppeteer.launch({
    args: onVercel ? chromium.args : [],
    executablePath: onVercel
      ? await chromium.executablePath()
      : process.env.CHROME_PATH,
    headless: true,
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({
      width: viewportWidth,
      height: 900,
      deviceScaleFactor: 2,
    });
    await page.emulateMediaType("screen");

    const browserErrors: string[] = [];
    page.on("pageerror", (err) => browserErrors.push(String(err)));
    page.on("requestfailed", (r) =>
      browserErrors.push(`request failed: ${r.url()}`),
    );
    page.on("response", (r) => {
      if (r.status() >= 400) browserErrors.push(`${r.status()} ${r.url()}`);
    });

    // Confine the browser to our own origin (fonts and images come from
    // /public, so they are same-origin). Anything else, including redirects to
    // internal addresses, is aborted.
    await page.setRequestInterception(true);
    page.on("request", (r) => {
      const u = r.url();
      if (u.startsWith("data:") || u.startsWith("blob:")) {
        r.continue();
        return;
      }
      try {
        if (ALLOWED_HOSTS.has(new URL(u).host)) {
          r.continue();
          return;
        }
      } catch {
        // Unparseable URL: fall through and block it.
      }
      r.abort();
    });

    // Copy the visitor's preferences (language, theme...) before the app boots.
    await page.evaluateOnNewDocument((entries: Record<string, string>) => {
      try {
        for (const [key, value] of Object.entries(entries)) {
          window.localStorage.setItem(key, value);
        }
      } catch {
        // Storage unavailable: fall back to app defaults.
      }
    }, storageEntries);

    const response = await page.goto(url, {
      waitUntil: "networkidle0",
      timeout: 30000,
    });
    if (!response || response.status() >= 400) {
      // 401/403 here usually means Vercel Deployment Protection is blocking the page.
      throw new Error(
        `Page ${url} responded with status ${response?.status() ?? "none"}`,
      );
    }
    try {
      await page.waitForSelector("[data-cv-root]", { timeout: 15000 });
    } catch {
      const snapshot = (await page.evaluate(
        `JSON.stringify({
          url: location.href,
          title: document.title,
          hasArticle: Boolean(document.querySelector("article")),
          rootChildren: document.getElementById("root") ? document.getElementById("root").children.length : -1,
          text: document.body.innerText.slice(0, 300),
        })`,
      )) as string;
      throw new Error(
        `Resume element [data-cv-root] not found. Page: ${snapshot}. Browser errors: ${browserErrors.slice(0, 5).join(" | ") || "none"}`,
      );
    }
    await page.evaluate("document.fonts.ready");
    await page.evaluate(
      `Promise.all(Array.from(document.images).map((img) => img.decode().catch(() => {})))`,
    );

    const height = (await page.evaluate(ISOLATE_SCRIPT)) as number | null;
    if (!height) {
      res.status(422).json({ error: "Resume element not found" });
      return;
    }

    const pdf = await page.pdf({
      width: `${viewportWidth}px`,
      height: `${height}px`,
      printBackground: true,
      pageRanges: "1",
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
    });

    const safeName = (filename ?? "cv.pdf").replace(/[^A-Za-z0-9._-]/g, "-");
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${safeName}"`);
    res.setHeader("Cache-Control", "no-store");
    res.status(200).send(Buffer.from(pdf));
  } catch (error) {
    // Details stay in server logs; the caller gets a generic message so
    // internal URLs and page contents are not leaked.
    console.error("CV PDF generation failed", error);
    res.status(500).json({ error: "PDF generation failed" });
  } finally {
    await browser.close();
  }
}
