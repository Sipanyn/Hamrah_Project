
export type ContactInput = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
};

export type CleanContact = {
  name: string;
  email: string;
  subject: string;
  message?: string;
};

function cleanText(value: unknown, maxLength: number): string {
  return typeof value === "string"
    ? value.trim().slice(0, maxLength)
    : "";
}

export function validateContact(
  input: ContactInput | null
): CleanContact | null {
  if (!input || typeof input !== "object") return null;

  const name = cleanText(input.name, 120);
  const email = cleanText(input.email, 254);
  const subject = cleanText(input.subject, 180);
  const message = cleanText(input.message, 5000);

  if (
    !name ||
    !subject ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return null;
  }

  return {
    name,
    email,
    subject,
    ...(message ? { message } : {}),
  };
}
