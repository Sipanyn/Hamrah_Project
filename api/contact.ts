const fallbackEndpoint =
  "https://ap-south-1.cdn.hygraph.com/content/cmwrwkw8l1m4z06wdyzhoz7uj/master";

type ContactInput = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
};

function json(body: Record<string, string>, status: number): Response {
  return Response.json(body, { status });
}

function cleanText(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== "POST") {
      return json({ error: "Method not allowed." }, 405);
    }

    const env = (globalThis as typeof globalThis & {
      process?: { env?: Record<string, string | undefined> };
    }).process?.env;
    const token = env?.HYGRAPH_CONTACT_TOKEN;
    const endpoint = env?.HYGRAPH_ENDPOINT ?? fallbackEndpoint;

    if (!token) {
      return json({ error: "Contact form is not configured." }, 503);
    }

    let input: ContactInput;
    try {
      input = (await request.json()) as ContactInput;
    } catch {
      return json({ error: "Invalid request." }, 400);
    }

    const name = cleanText(input.name, 120);
    const email = cleanText(input.email, 254);
    const subject = cleanText(input.subject, 180);
    const message = cleanText(input.message, 5000);

    if (!name || !subject || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ error: "Please check the required fields." }, 400);
    }

    const data = { name, email, subject, ...(message ? { message } : {}) };
    const query = `
      mutation CreateContactMessage($data: ContactMessageCreateInput!) {
        createContactMessage(data: $data) { id }
      }
    `;

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query, variables: { data } }),
      });

      const result = (await response.json()) as {
        data?: { createContactMessage?: { id?: string } };
        errors?: unknown[];
      };

      if (!response.ok || result.errors?.length || !result.data?.createContactMessage?.id) {
        return json({ error: "Message could not be sent." }, 502);
      }

      return json({ message: "Message sent." }, 201);
    } catch {
      return json({ error: "Message could not be sent." }, 502);
    }
  },
};
