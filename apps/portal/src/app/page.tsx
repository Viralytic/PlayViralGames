import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WaitlistForm } from "./waitlist-form";

export default function ComingSoonPage() {
  return (
    <div className="relative isolate flex min-h-dvh flex-col overflow-hidden">
      {/* Yellow glow: 1100×560 ellipse, 16% opacity, blur 137.5 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[560px] w-[1100px] max-w-[160vw] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-brand/16 blur-[137.5px]"
      />

      <SiteHeader />

      <main className="flex flex-1 flex-col items-center justify-center px-4 pt-16 text-center sm:pt-[52px]">
        <p className="inline-flex h-[31px] items-center rounded-full border border-brand-line bg-brand-tint px-4 text-[13px] font-bold uppercase tracking-[0.06em] text-brand">
          Çok yakında
        </p>

        <h1 className="mt-6 text-[2.875rem] leading-[1.04] font-extrabold tracking-[-0.05em] text-text sm:mt-[30px] sm:text-[80px]">
          Viral oyunların
          <br />
          yeni adresi.
        </h1>

        <p className="mt-6 max-w-[560px] text-lg leading-[1.5] text-text-muted sm:mt-[26px] sm:text-xl">
          Sosyal medyada gördüğün oyunu bul, hemen oyna, her gün arkadaşlarınla yarış.
        </p>

        <WaitlistForm />
      </main>

      <SiteFooter />
    </div>
  );
}
