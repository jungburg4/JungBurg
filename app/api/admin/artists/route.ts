import { NextRequest, NextResponse } from "next/server";
import { isAuthed } from "@/lib/auth";
import { getArtists, saveArtists } from "@/lib/artists";
import type { Artist } from "@/lib/types";

/** 管理者用：現在のアーティスト一覧を返す。 */
export async function GET() {
  if (!(await isAuthed())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ artists: await getArtists() });
}

/** 受け取ったデータを検証・正規化して Artist[] にする。 */
function normalize(input: unknown): Artist[] | { error: string } {
  if (!Array.isArray(input)) return { error: "データ形式が不正です。" };

  const seen = new Set<string>();
  const artists: Artist[] = [];

  input.forEach((raw, i) => {
    const r = (raw ?? {}) as Record<string, unknown>;
    const id = String(r.id ?? "").trim();
    const name = String(r.name ?? "").trim();

    if (!id) throw new Error(`${i + 1} 番目：ID（スラッグ）は必須です。`);
    if (!/^[a-zA-Z0-9_-]+$/.test(id))
      throw new Error(`ID「${id}」は半角英数・ハイフン・アンダースコアのみ使用できます。`);
    if (seen.has(id)) throw new Error(`ID「${id}」が重複しています。`);
    seen.add(id);
    if (!name) throw new Error(`${i + 1} 番目：名前は必須です。`);

    const works = Array.isArray(r.works)
      ? r.works.map((w) => String(w).trim()).filter(Boolean)
      : String(r.works ?? "")
          .split("\n")
          .map((w) => w.trim())
          .filter(Boolean);

    const orderNum = Number(r.order);

    artists.push({
      id,
      name,
      school: String(r.school ?? "").trim(),
      department: String(r.department ?? "").trim(),
      year: String(r.year ?? "").trim(),
      medium: String(r.medium ?? "").trim(),
      bio: String(r.bio ?? ""),
      suzuriUrl: String(r.suzuriUrl ?? "").trim(),
      works,
      thumbnail: String(r.thumbnail ?? "").trim(),
      order: Number.isFinite(orderNum) ? orderNum : i + 1,
    });
  });

  return artists;
}

/** 管理者用：アーティスト一覧をまるごと保存する。 */
export async function PUT(req: NextRequest) {
  if (!(await isAuthed())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  let payload: unknown;
  try {
    const json = await req.json();
    payload = (json as { artists?: unknown }).artists ?? json;
  } catch {
    return NextResponse.json({ error: "JSON の解析に失敗しました。" }, { status: 400 });
  }

  let artists: Artist[];
  try {
    const result = normalize(payload);
    if (!Array.isArray(result)) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }
    artists = result;
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "検証に失敗しました。" },
      { status: 400 },
    );
  }

  try {
    await saveArtists(artists);
  } catch {
    return NextResponse.json(
      {
        error:
          "ファイルへの保存に失敗しました。Vercel などの本番環境ではファイルシステムが読み取り専用のため書き込めません（ローカル開発では保存できます）。",
      },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true, artists: await getArtists() });
}
