import { Logo } from "./Logo";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-black/5">
      <div className="mx-auto flex max-w-content flex-col gap-8 px-5 py-14 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <Logo className="h-16" />
          <p className="mt-3 text-xs text-ink/50">{site.origin}</p>
        </div>

        <nav className="flex flex-col gap-3 text-sm sm:items-end">
          <a
            href={site.suzuriUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink/70 transition-colors hover:text-ink"
          >
            Suzuri で購入 ↗
          </a>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink/70 transition-colors hover:text-ink"
          >
            Instagram ↗
          </a>
        </nav>
      </div>
      <div className="mx-auto max-w-content px-5 pb-10 sm:px-8">
        <p className="text-xs text-ink/40">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
