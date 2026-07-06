import Link from "next/link";
import { Logo } from "./Logo";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-paper/85 backdrop-blur">
      <div className="mx-auto flex max-w-content items-center justify-between px-5 py-3 sm:px-8">
        <Link href="/" aria-label="Jung Burg ホーム" className="shrink-0">
          <Logo className="h-12 sm:h-14" />
        </Link>
        <nav className="flex items-center gap-5 text-sm sm:gap-8 sm:text-[15px]">
          <Link
            href="/#artists"
            className="text-ink/70 transition-colors hover:text-ink"
          >
            アーティスト
          </Link>
          <Link
            href="/about"
            className="text-ink/70 transition-colors hover:text-ink"
          >
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
