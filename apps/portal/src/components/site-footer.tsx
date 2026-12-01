import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="px-4 pb-8 pt-12 text-center text-[13px] text-text-subtle sm:pb-10">
      © 2026 Play Viral Games ·{" "}
      <Link href="/gizlilik" className="hover:text-text-muted">
        Gizlilik
      </Link>{" "}
      ·{" "}
      <Link href="/kvkk" className="hover:text-text-muted">
        KVKK
      </Link>
    </footer>
  );
}
