"use client";

import { useActionState } from "react";
import { joinWaitlist, type WaitlistState } from "./actions";

const initialState: WaitlistState = { status: "idle" };

export function WaitlistForm() {
  const [state, formAction, pending] = useActionState(joinWaitlist, initialState);
  const done = state.status === "success";

  return (
    <div className="mt-8 w-full max-w-[502px] sm:mt-[26px]">
      <form action={formAction} className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="email" className="sr-only">
          E-posta adresin
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="E-posta adresin"
          disabled={pending || done}
          aria-describedby="waitlist-status"
          className="h-14 w-full min-w-0 rounded-full border border-line bg-ink-raised px-[22px] text-base text-text placeholder:text-text-muted outline-none transition-colors focus:border-brand/60 disabled:opacity-60 sm:flex-1"
        />
        {/* Honeypot */}
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[9999px] size-px opacity-0"
        />
        <button
          type="submit"
          disabled={pending || done}
          className="h-14 shrink-0 cursor-pointer rounded-full bg-brand px-6 text-base font-bold text-brand-ink transition hover:brightness-105 active:scale-[0.98] disabled:cursor-default disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:w-[150px]"
        >
          {pending ? "Gönderiliyor…" : done ? "Listedesin ✓" : "Haber ver"}
        </button>
      </form>

      <p
        id="waitlist-status"
        aria-live="polite"
        className={`mt-[10px] text-[13px] ${
          state.status === "error"
            ? "text-[#ff7a6b]"
            : state.status === "success"
              ? "text-brand"
              : "text-text-subtle"
        }`}
      >
        {state.status === "idle" ? "Açıldığında tek bir e-posta göndeririz." : state.message}
      </p>
    </div>
  );
}
