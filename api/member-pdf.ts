
import { renderMemberPdf } from "./_lib/render-member-pdf.js";

export const config = { maxDuration: 30 };

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== "GET") {
      return new Response("Method not allowed", { status: 405 });
    }

    const url = new URL(request.url);
    const slug = url.searchParams.get("slug");

    if (!slug || !/^[a-z0-9-]+$/i.test(slug)) {
      return new Response("Invalid slug", { status: 400 });
    }

    // Use the same origin that received the PDF request.
    const origin = url.origin;

    const locale = url.searchParams.get("locale") === "fa" ? "fa" : "en";
    const theme = url.searchParams.get("theme") === "light" ? "light" : "dark";

    try {
      const pdf = await renderMemberPdf(
        slug,
        origin.replace(/\/$/, ""),
        locale,
        theme
      );

      return new Response(new Uint8Array(pdf), {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="${slug}-cv.pdf"`,
        },
      });
    } catch (error) {
      console.error("Could not generate member PDF.", error);
      return new Response("Could not generate PDF", { status: 502 });
    }
  },
};
