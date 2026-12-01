import Link from "next/link";
import { LogoMark } from "./logo-mark";

export function SiteHeader() {
  return (
    <header className="flex justify-center pt-8 sm:pt-12">
      <Link
        href="/"
        className="flex items-center gap-[7px] rounded-xl outline-offset-4 focus-visible:outline-2 focus-visible:outline-brand"
      >
        <LogoMark className="size-10" />
        <span className="text-xl font-bold text-text">Play Viral Games</span>
      </Link>
    </header>
  );
}
