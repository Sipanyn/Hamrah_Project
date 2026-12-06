import type { VercelRequest, VercelResponse } from "@vercel/node";
import chromium from "@sparticuz/chromium";
import puppeteer from "puppeteer-core";

export const config = { maxDuration: 60 };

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

  if (!path || !SAFE_PATH.test(path)) {
    res.status(400).json({ error: "Invalid path" });
    return;
  }
  const viewportWidth = Math.min(
    Math.max(Math.round(Number(width) || 1280), 320),
    2400,
  );

  const host = (req.headers["x-forwarded-host"] ?? req.headers.host) as string;
  const protocol = /^localhost|^127\./.test(host) ? "http" : "https";
  const url = `${protocol}://${host}${path}`;

  const onVercel = Boolean(process.env.VERCEL) && !process.env.VERCEL_DEV;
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
    page.on("requestfailed", (req) =>
      browserErrors.push(`request failed: ${req.url()}`),
    );
    page.on("response", (res) => {
      if (res.status() >= 400)
        browserErrors.push(`${res.status()} ${res.url()}`);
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
    }, localStorage ?? {});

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
    console.error("CV PDF generation failed", error);
    res.status(500).json({
      error: "PDF generation failed",
      detail: error instanceof Error ? error.message : String(error),
    });
  } finally {
    await browser.close();
  }
}
