import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: site.description,
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-2xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="flex flex-col items-center text-center">
        <Logo className="h-28" />
        <h1 className="mt-6 font-serif text-4xl italic tracking-wide">About</h1>
      </div>

      <section className="mt-16">
        <h2 className="font-serif text-xl italic text-ink/80">Concept</h2>
        <div className="mt-4 space-y-5 leading-loose text-ink/80">
          <p>
            {site.name}（ユング・ブルク）は、美大に通う若いアーティストの作品を、
            Tシャツというかたちで世に届けるアパレルブランドです。
            ギャラリーの白い壁の中ではなく、日々の街の中へ。
            まだ名前の知られていない才能が描いた一枚を、
            あなたが着て歩くことで、作品は新しい場所へと旅していきます。
          </p>
          <p>
            すべてのTシャツは、オンデマンドプリントサービス「Suzuri」を通じて、
            一枚ずつ丁寧にプリント・お届けします。
            売上はアーティストへと還元され、次の制作を支えます。
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-xl italic text-ink/80">
          jung burg とは
        </h2>
        <div className="mt-4 space-y-5 leading-loose text-ink/80">
          <p>
            ブランド名の <span className="font-serif italic">jung burg</span> は、
            ドイツ語で「若い」を意味する <em className="not-italic font-medium">Jung</em> と、
            「城」を意味する <em className="not-italic font-medium">Burg</em> を重ねた言葉。
            砂浜に積み上げられる城のように、こわれやすくも確かな、
            若い衝動そのものへの敬意を込めています。
          </p>
          <p>
            私たちは、慶應義塾大学の学生を中心に 2026 年に活動を始めました。
            アーティストと一緒にデザインを選び、
            作品が最も映えるかたちを探しながら、
            美大生とその作品に出会う場所をつくっています。
          </p>
        </div>
      </section>

      <div className="mt-16 flex flex-col items-center gap-4 border-t border-black/10 pt-12 text-center">
        <p className="text-sm text-ink/60">
          アーティストとその作品を見る
        </p>
        <Link
          href="/#artists"
          className="inline-flex items-center gap-2 bg-ink px-7 py-3.5 text-sm text-paper transition-colors hover:bg-accent"
        >
          Artists を見る
        </Link>
      </div>
    </article>
  );
}
