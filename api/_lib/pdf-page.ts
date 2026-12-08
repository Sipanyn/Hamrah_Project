
import type { Page } from "puppeteer-core";

const WIDTH = 1200;

export async function preparePdfPage(
  page: Page,
  slug: string,
  origin: string,
  locale: string,
  theme: string
) {
  await page.setViewport({
    width: WIDTH,
    height: 900,
  });

  await page.evaluateOnNewDocument((lang, mode) => {
    localStorage.setItem(
      "nova-preferences",
      JSON.stringify({
        locale: lang,
        theme: mode,
      })
    );
  }, locale, theme);

  await page.goto(`${origin}/team/${slug}?print=1`, {
    waitUntil: "domcontentloaded",
    timeout: 30000,
  });

  await page.waitForSelector("[data-pdf-ready='true']", {
    timeout: 15000,
  });

  await page.evaluate(() => document.fonts.ready);
  await page.emulateMediaType("screen");

  await page.addStyleTag({
    content: "header, footer, nav { display: none !important; }",
  });
}

export async function getPdfHeight(page: Page): Promise<number> {
  return page.evaluate(
    () => Math.ceil(document.documentElement.scrollHeight)
  );
}

export const PDF_WIDTH = WIDTH;
