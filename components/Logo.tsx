/**
 * ブランドロゴ（砂の城のスケッチ＋「jung burg」）。
 * 背景を透過した PNG（public/logo.png）を使用。どんな背景色にも重ねられる。
 * サイズは呼び出し側で高さ（例: "h-14"）を渡す。
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo.png"
      alt="jung burg"
      className={`w-auto select-none ${className}`}
    />
  );
}
