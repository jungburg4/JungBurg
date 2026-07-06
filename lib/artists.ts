import { promises as fs } from "fs";
import path from "path";
import type { Artist } from "./types";

/** データの実体。public 配下に置くことで管理者ページから書き込める。 */
export const DATA_PATH = path.join(process.cwd(), "public", "data", "artists.json");

/** 表示順（order 昇順）で全アーティストを取得する。 */
export async function getArtists(): Promise<Artist[]> {
  const raw = await fs.readFile(DATA_PATH, "utf-8");
  const list = JSON.parse(raw) as Artist[];
  return [...list].sort((a, b) => a.order - b.order);
}

/** id で 1 人取得する。存在しなければ undefined。 */
export async function getArtist(id: string): Promise<Artist | undefined> {
  const list = await getArtists();
  return list.find((a) => a.id === id);
}

/** 全アーティストを JSON ファイルに書き戻す（管理者ページ用）。 */
export async function saveArtists(list: Artist[]): Promise<void> {
  const sorted = [...list].sort((a, b) => a.order - b.order);
  await fs.writeFile(DATA_PATH, JSON.stringify(sorted, null, 2) + "\n", "utf-8");
}
