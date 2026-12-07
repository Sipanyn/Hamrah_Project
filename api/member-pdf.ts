import chromium from "@sparticuz/chromium";
import puppeteer from "puppeteer-core";

export const config = { maxDuration: 30 };

const WIDTH = 1200;

export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const slug = url.searchParams.get("slug");
    const lang = url.searchParams.get("locale") === "fa" ? "fa" : "en";
    const theme = url.searchParams.get("theme") === "light" ? "light" : "dark";

    if (!slug || !/^[a-z0-9-]+$/i.test(slug)) {
      return new Response("Invalid slug", { status: 400 });
    }

    const origin = process.env.SITE_URL;
    if (!origin) return new Response("SITE_URL not set", { status: 500 });

    const browser = await puppeteer.launch({
      args: chromium.args,
      executablePath: await chromium.executablePath(),
      headless: true,
    });

    try {
      const page = await browser.newPage();
      await page.setViewport({ width: WIDTH, height: 900 });

      await page.evaluateOnNewDocument(
        (l, t) => {
          localStorage.setItem(
            "nova-preferences",
            JSON.stringify({ locale: l, theme: t }),
          );
        },
        lang,
        theme,
      );

      await page.goto(`${origin}/team/${slug}?print=1`, {
        waitUntil: "networkidle0",
      });
      await page.waitForSelector("[data-pdf-ready='true']", { timeout: 15000 });
      await page.evaluate(() => document.fonts.ready);
      await page.emulateMediaType("screen");
      await page.addStyleTag({
        content: `
    header, footer, nav { display: none !important; }
  `,
      });

      const height = await page.evaluate(() =>
        Math.ceil(document.documentElement.scrollHeight),
      );

      const pdf = await page.pdf({
        width: `${WIDTH}px`,
        height: `${height + 1}px`,
        printBackground: true,
        pageRanges: "1",
        margin: { top: 0, right: 0, bottom: 0, left: 0 },
      });

      return new Response(new Uint8Array(pdf), {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="${slug}-cv.pdf"`,
        },
      });
    } finally {
      await browser.close();
    }
  },
};
