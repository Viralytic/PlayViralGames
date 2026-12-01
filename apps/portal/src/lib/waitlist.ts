import "server-only";

/**
 * Persists a waitlist e-mail. Storage is provisioned through the Vercel
 * Marketplace; until it is connected this fails loudly instead of
 * silently dropping sign-ups.
 */
export async function addSubscriber(email: string): Promise<"created" | "exists"> {
  void email;
  throw new Error("Waitlist storage is not connected yet");
}
