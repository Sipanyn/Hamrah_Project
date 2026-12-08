import chromium from "@sparticuz/chromium";
import puppeteer from "puppeteer-core";

const WIDTH = 1200;

export async function renderMemberPdf(slug: string, origin: string, locale: string, theme: string) {
  const browser = await puppeteer.launch({
    args: chromium.args, executablePath: await chromium.executablePath(), headless: true,
  });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: WIDTH, height: 900 });
    await page.evaluateOnNewDocument((lang, mode) => {
      localStorage.setItem("nova-preferences", JSON.stringify({ locale: lang, theme: mode }));
    }, locale, theme);
    await page.goto(`${origin}/team/${slug}?print=1`, { waitUntil: "networkidle0" });
    await page.waitForSelector("[data-pdf-ready='true']", { timeout: 15000 });
    await page.evaluate(() => document.fonts.ready);
    await page.emulateMediaType("screen");
    await page.addStyleTag({ content: "header, footer, nav { display: none !important; }" });
    const height = await page.evaluate(() => Math.ceil(document.documentElement.scrollHeight));
    return await page.pdf({
      width: `${WIDTH}px`, height: `${height + 1}px`, printBackground: true,
      pageRanges: "1", margin: { top: 0, right: 0, bottom: 0, left: 0 },
    });
  } finally {
    await browser.close();
  }
}
