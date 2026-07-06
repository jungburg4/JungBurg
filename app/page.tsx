import { getArtists } from "@/lib/artists";
import { ArtistCard } from "@/components/ArtistCard";
import { Logo } from "@/components/Logo";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const artists = await getArtists();

  return (
    <>
      {/* ヒーロー */}
      <section className="mx-auto max-w-content px-5 sm:px-8">
        <div className="flex flex-col items-center py-20 text-center sm:py-28">
          <Logo className="h-44 sm:h-56" />
          <h1 className="sr-only">{site.name}</h1>
          <p className="mt-8 text-xl font-medium sm:text-2xl">{site.tagline}</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/60">
            {site.description}
          </p>
          <p className="mt-7 text-[11px] tracking-[0.25em] text-ink/45">
            {site.origin}
          </p>
        </div>
      </section>

      {/* アーティスト一覧 */}
      <section
        id="artists"
        className="mx-auto max-w-content scroll-mt-24 px-5 pt-6 sm:px-8"
      >
        <div className="flex items-baseline justify-between border-b border-black/10 pb-4">
          <h2 className="font-serif text-2xl italic">Artists</h2>
          <span className="text-sm text-ink/45">{artists.length} 名</span>
        </div>

        {artists.length === 0 ? (
          <p className="py-20 text-center text-ink/50">
            アーティストは現在準備中です。
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 pt-8 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-4">
            {artists.map((artist) => (
              <ArtistCard key={artist.id} artist={artist} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
