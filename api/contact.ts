import { validateContact, type ContactInput } from "./_lib/contact-input.js";
import { sendContactMessage } from "./_lib/send-contact.js";
import { getHygraphEndpoint } from "./_lib/hygraph-config.js";
import { processEnv } from "./_lib/process-env.js";

const json = (body: Record<string, string>, status: number) => Response.json(body, { status });

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== "POST") return json({ error: "Method not allowed." }, 405);

    const env = processEnv();
    const token = env?.HYGRAPH_CONTACT_TOKEN?.trim().replace(/^Bearer\s+/i, "");
    const endpoint = getHygraphEndpoint();
    if (!token) return json({ error: "Contact form is not configured." }, 503);

    let input: ContactInput;
    try { input = await request.json() as ContactInput; }
    catch { return json({ error: "Invalid request." }, 400); }
    const data = validateContact(input);
    if (!data) return json({ error: "Please check the required fields." }, 400);

    try {
      const sent = await sendContactMessage(data, token, endpoint);
      return sent ? json({ message: "Message sent." }, 201) : json({ error: "Message could not be sent." }, 502);
    } catch (error) {
      console.error("Contact API could not reach Hygraph.", error);
      return json({ error: "Message could not be sent." }, 502);
    }
  },
};
