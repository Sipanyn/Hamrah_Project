
import puppeteer from "puppeteer-core";
import { getBrowserConfig } from "./browser-config.js";
import { getPdfHeight, PDF_WIDTH, preparePdfPage } from "./pdf-page.js";

export async function renderMemberPdf(
  slug: string,
  origin: string,
  locale: string,
  theme: string
) {
  const browser = await puppeteer.launch(
    await getBrowserConfig()
  );

  try {
    const page = await browser.newPage();

    await preparePdfPage(
      page,
      slug,
      origin,
      locale,
      theme
    );

    const height = await getPdfHeight(page);

    return await page.pdf({
      width: `${PDF_WIDTH}px`,
      height: `${height + 1}px`,
      printBackground: true,
      pageRanges: "1",
      margin: {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
      },
    });
  } finally {
    await browser.close();
  }
}
