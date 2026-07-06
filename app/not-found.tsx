import Link from "next/link";
import { Logo } from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-content flex-col items-center px-5 py-28 text-center sm:px-8">
      <Logo className="h-24" />
      <h1 className="mt-6 font-serif text-3xl italic">Page not found</h1>
      <p className="mt-3 text-sm text-ink/55">
        お探しのページは見つかりませんでした。
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 bg-ink px-7 py-3.5 text-sm text-paper transition-colors hover:bg-accent"
      >
        ホームへ戻る
      </Link>
    </div>
  );
}
