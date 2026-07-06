import Link from "next/link";
import type { Artist } from "@/lib/types";

export function ArtistCard({ artist }: { artist: Artist }) {
  return (
    <Link href={`/artists/${artist.id}`} className="group block">
      <div className="overflow-hidden bg-white ring-1 ring-black/5">
        {/* 作品 URL は任意のホストのため next/image ではなく img を使用 */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={artist.thumbnail}
          alt={`${artist.name} のサムネイル`}
          loading="lazy"
          className="aspect-[4/5] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-3">
        <h3 className="font-serif text-lg tracking-wide">{artist.name}</h3>
        <p className="mt-0.5 text-sm text-ink/55">{artist.school}</p>
      </div>
    </Link>
  );
}
