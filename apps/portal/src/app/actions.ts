"use server";

import { z } from "zod";
import { addSubscriber } from "@/lib/waitlist";

export type WaitlistState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

const schema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  // Honeypot: real users never see or fill this field.
  company: z.string().max(0).optional(),
});

export async function joinWaitlist(
  _prev: WaitlistState,
  formData: FormData,
): Promise<WaitlistState> {
  const parsed = schema.safeParse({
    email: formData.get("email"),
    company: formData.get("company") ?? undefined,
  });

  if (!parsed.success) {
    if (parsed.error.issues.some((i) => i.path[0] === "company")) {
      // Bot — pretend it worked.
      return { status: "success", message: "Teşekkürler! Açıldığında haber vereceğiz." };
    }
    return { status: "error", message: "Geçerli bir e-posta adresi gir." };
  }

  try {
    const result = await addSubscriber(parsed.data.email);
    return {
      status: "success",
      message:
        result === "exists"
          ? "Zaten listedesin. Açıldığında haber vereceğiz."
          : "Teşekkürler! Açıldığında haber vereceğiz.",
    };
  } catch (error) {
    console.error("[waitlist] failed to save subscriber", error);
    return { status: "error", message: "Şu an kaydedemedik. Lütfen biraz sonra tekrar dene." };
  }
}
