
import type { CleanContact } from "./contact-input.js";

const query = `mutation CreateContactMessage($data: ContactMessageCreateInput!) {
  createContactMessage(data: $data) { id }
}`;

export async function sendContactMessage(
  data: CleanContact,
  token: string,
  endpoint: string
): Promise<boolean> {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
      variables: { data },
    }),
  });

  const body = await response.text();

  let result: {
    data?: {
      createContactMessage?: {
        id?: string;
      };
    };
    errors?: unknown[];
  };

  try {
    result = JSON.parse(body) as typeof result;
  } catch {
    console.error("Hygraph returned a non-JSON response.", {
      status: response.status,
      response: body.slice(0, 2000),
    });
    return false;
  }

  if (
    !response.ok ||
    result.errors?.length ||
    !result.data?.createContactMessage?.id
  ) {
    console.error("Hygraph contact mutation failed.", {
      status: response.status,
      response: body.slice(0, 2000),
      errors: result.errors,
    });
    return false;
  }

  return true;
}
