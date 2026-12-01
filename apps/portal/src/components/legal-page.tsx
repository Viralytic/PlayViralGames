import { LEGAL } from "@/lib/legal";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 pt-16 sm:pt-24">
        <h1 className="text-4xl font-extrabold tracking-[-0.03em] text-text">{title}</h1>
        <p className="mt-3 text-sm text-text-subtle">Son güncelleme: {LEGAL.updatedAt}</p>
        <div className="mt-10 space-y-5 text-[15px] leading-relaxed text-text-muted [&_h2]:pt-4 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-text [&_a]:text-brand [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
          {children}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
