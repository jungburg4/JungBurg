import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArtist, getArtists } from "@/lib/artists";
import { ArtistCard } from "@/components/ArtistCard";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const artist = await getArtist(id);
  if (!artist) return { title: "Not Found" };
  return {
    title: artist.name,
    description: `${artist.name}（${artist.school} ${artist.department}）の作品`,
  };
}

export default async function ArtistPage({ params }: Params) {
  const { id } = await params;
  const artist = await getArtist(id);
  if (!artist) notFound();

  const others = (await getArtists()).filter((a) => a.id !== artist.id);

  const profile: { label: string; value: string }[] = [
    { label: "学校", value: artist.school },
    { label: "学部・学科", value: artist.department },
    { label: "学年", value: artist.year },
    { label: "画材", value: artist.medium },
  ];

  return (
    <div className="mx-auto max-w-content px-5 py-12 sm:px-8 sm:py-16">
      <Link
        href="/#artists"
        className="text-sm text-ink/55 transition-colors hover:text-ink"
      >
        ← Artists
      </Link>

      {/* プロフィール */}
      <header className="mt-8 border-b border-black/10 pb-10">
        <h1 className="font-serif text-5xl italic tracking-wide sm:text-6xl">
          {artist.name}
        </h1>

        <dl className="mt-8 grid grid-cols-1 gap-x-10 gap-y-3 sm:grid-cols-2">
          {profile.map((row) => (
            <div key={row.label} className="flex gap-4 text-sm">
              <dt className="w-20 shrink-0 text-ink/45">{row.label}</dt>
              <dd className="text-ink/85">{row.value}</dd>
            </div>
          ))}
        </dl>

        {artist.bio && (
          <p className="mt-8 max-w-2xl leading-loose text-ink/80">{artist.bio}</p>
        )}

        <div className="mt-9">
          <a
            href={artist.suzuriUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-ink px-7 py-3.5 text-sm text-paper transition-colors hover:bg-accent"
          >
            Suzuri で購入する ↗
          </a>
        </div>
      </header>

      {/* 作品ギャラリー */}
      <section className="mt-12">
        <h2 className="font-serif text-2xl italic">Works</h2>
        {artist.works.length === 0 ? (
          <p className="py-12 text-center text-ink/50">作品は準備中です。</p>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {artist.works.map((src, i) => (
              <div key={i} className="bg-white ring-1 ring-black/5">
                {/* 作品 URL は任意のホストのため next/image ではなく img を使用 */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={`${artist.name} の作品 ${i + 1}`}
                  loading="lazy"
                  className="w-full object-contain"
                />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 他のアーティストへの回遊 */}
      {others.length > 0 && (
        <section className="mt-20 border-t border-black/10 pt-12">
          <div className="flex items-baseline justify-between pb-6">
            <h2 className="font-serif text-2xl italic">Other Artists</h2>
            <Link
              href="/#artists"
              className="text-sm text-ink/55 transition-colors hover:text-ink"
            >
              すべて見る →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-4">
            {others.slice(0, 4).map((a) => (
              <ArtistCard key={a.id} artist={a} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
