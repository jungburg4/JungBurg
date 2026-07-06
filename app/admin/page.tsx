"use client";

import { useEffect, useState } from "react";
import type { Artist } from "@/lib/types";

type Status = "loading" | "login" | "ready";

function blankArtist(order: number): Artist {
  return {
    id: "",
    name: "",
    school: "",
    department: "",
    year: "",
    medium: "",
    bio: "",
    suzuriUrl: "",
    works: [],
    thumbnail: "",
    order,
  };
}

const inputClass =
  "w-full border border-black/15 bg-white px-3 py-2 text-sm outline-none focus:border-ink";
const labelClass = "mb-1 block text-xs text-ink/50";

export default function AdminPage() {
  const [status, setStatus] = useState<Status>("loading");
  const [password, setPassword] = useState("");
  const [artists, setArtists] = useState<Artist[]>([]);
  const [message, setMessage] = useState<{ kind: "ok" | "err"; text: string } | null>(
    null,
  );
  const [saving, setSaving] = useState(false);

  // 初回：認証済みかどうか確認しつつデータ取得
  useEffect(() => {
    (async () => {
      const res = await fetch("/api/admin/artists");
      if (res.ok) {
        const data = await res.json();
        setArtists(data.artists);
        setStatus("ready");
      } else {
        setStatus("login");
      }
    })();
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      setPassword("");
      const data = await (await fetch("/api/admin/artists")).json();
      setArtists(data.artists);
      setStatus("ready");
    } else {
      const data = await res.json().catch(() => ({}));
      setMessage({ kind: "err", text: data.error ?? "ログインに失敗しました。" });
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    setArtists([]);
    setStatus("login");
  }

  function update(index: number, patch: Partial<Artist>) {
    setArtists((prev) =>
      prev.map((a, i) => (i === index ? { ...a, ...patch } : a)),
    );
  }

  function addArtist() {
    const nextOrder =
      artists.reduce((max, a) => Math.max(max, a.order), 0) + 1;
    setArtists((prev) => [...prev, blankArtist(nextOrder)]);
  }

  function removeArtist(index: number) {
    if (!confirm("このアーティストを削除しますか？")) return;
    setArtists((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSave() {
    setSaving(true);
    setMessage(null);
    const res = await fetch("/api/admin/artists", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ artists }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok) {
      setArtists(data.artists);
      setMessage({ kind: "ok", text: "保存しました。" });
    } else {
      setMessage({ kind: "err", text: data.error ?? "保存に失敗しました。" });
    }
    setSaving(false);
  }

  if (status === "loading") {
    return (
      <div className="mx-auto max-w-content px-5 py-24 text-center text-ink/50 sm:px-8">
        読み込み中…
      </div>
    );
  }

  if (status === "login") {
    return (
      <div className="mx-auto max-w-sm px-5 py-24 sm:px-8">
        <h1 className="text-center font-serif text-3xl italic">Admin</h1>
        <p className="mt-2 text-center text-sm text-ink/50">
          管理者パスワードを入力してください。
        </p>
        <form onSubmit={handleLogin} className="mt-8 space-y-4">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="パスワード"
            autoFocus
            className={inputClass}
          />
          <button
            type="submit"
            className="w-full bg-ink py-3 text-sm text-paper transition-colors hover:bg-accent"
          >
            ログイン
          </button>
        </form>
        {message && (
          <p className="mt-4 text-center text-sm text-accent">{message.text}</p>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-3xl italic">Admin</h1>
        <button
          onClick={handleLogout}
          className="text-sm text-ink/55 transition-colors hover:text-ink"
        >
          ログアウト
        </button>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-ink/50">
        変更は <code className="text-ink/70">public/data/artists.json</code> に保存されます。
        ローカル開発では保存できますが、Vercel などの本番環境ではファイルが読み取り専用のため保存できません。
      </p>

      <div className="mt-8 space-y-6">
        {artists.map((artist, i) => (
          <div
            key={i}
            className="border border-black/10 bg-white/60 p-5 sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                {artist.thumbnail ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={artist.thumbnail}
                    alt=""
                    className="h-12 w-12 object-cover ring-1 ring-black/10"
                  />
                ) : (
                  <div className="h-12 w-12 bg-black/5" />
                )}
                <span className="font-serif text-lg">
                  {artist.name || "（名称未設定）"}
                </span>
              </div>
              <button
                onClick={() => removeArtist(i)}
                className="text-xs text-accent/80 transition-colors hover:text-accent"
              >
                削除
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>ID（URL スラッグ・半角英数）</label>
                <input
                  className={inputClass}
                  value={artist.id}
                  onChange={(e) => update(i, { id: e.target.value })}
                  placeholder="kaze"
                />
              </div>
              <div>
                <label className={labelClass}>表示順</label>
                <input
                  type="number"
                  className={inputClass}
                  value={artist.order}
                  onChange={(e) => update(i, { order: Number(e.target.value) })}
                />
              </div>
              <div>
                <label className={labelClass}>名前</label>
                <input
                  className={inputClass}
                  value={artist.name}
                  onChange={(e) => update(i, { name: e.target.value })}
                />
              </div>
              <div>
                <label className={labelClass}>学校名</label>
                <input
                  className={inputClass}
                  value={artist.school}
                  onChange={(e) => update(i, { school: e.target.value })}
                />
              </div>
              <div>
                <label className={labelClass}>学部・学科</label>
                <input
                  className={inputClass}
                  value={artist.department}
                  onChange={(e) => update(i, { department: e.target.value })}
                />
              </div>
              <div>
                <label className={labelClass}>学年</label>
                <input
                  className={inputClass}
                  value={artist.year}
                  onChange={(e) => update(i, { year: e.target.value })}
                />
              </div>
              <div>
                <label className={labelClass}>画材</label>
                <input
                  className={inputClass}
                  value={artist.medium}
                  onChange={(e) => update(i, { medium: e.target.value })}
                />
              </div>
              <div>
                <label className={labelClass}>Suzuri URL</label>
                <input
                  className={inputClass}
                  value={artist.suzuriUrl}
                  onChange={(e) => update(i, { suzuriUrl: e.target.value })}
                  placeholder="https://suzuri.jp/..."
                />
              </div>
            </div>

            <div className="mt-4">
              <label className={labelClass}>プロフィール文</label>
              <textarea
                className={`${inputClass} min-h-24 resize-y`}
                value={artist.bio}
                onChange={(e) => update(i, { bio: e.target.value })}
              />
            </div>

            <div className="mt-4">
              <label className={labelClass}>サムネイル画像 URL</label>
              <input
                className={inputClass}
                value={artist.thumbnail}
                onChange={(e) => update(i, { thumbnail: e.target.value })}
                placeholder="/works/xxx.jpg または https://..."
              />
            </div>

            <div className="mt-4">
              <label className={labelClass}>
                作品画像 URL（1 行に 1 つ）
              </label>
              <textarea
                className={`${inputClass} min-h-24 resize-y font-mono text-xs`}
                value={artist.works.join("\n")}
                onChange={(e) =>
                  update(i, { works: e.target.value.split("\n") })
                }
                placeholder={"/works/a.jpg\nhttps://example.com/b.jpg"}
              />
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={addArtist}
        className="mt-6 w-full border border-dashed border-black/25 py-3 text-sm text-ink/60 transition-colors hover:border-ink hover:text-ink"
      >
        ＋ アーティストを追加
      </button>

      {/* 保存バー */}
      <div className="sticky bottom-0 mt-8 flex items-center justify-between gap-4 border-t border-black/10 bg-paper/90 py-4 backdrop-blur">
        {message ? (
          <p
            className={`text-sm ${
              message.kind === "ok" ? "text-ink/70" : "text-accent"
            }`}
          >
            {message.text}
          </p>
        ) : (
          <span className="text-sm text-ink/40">{artists.length} 名</span>
        )}
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-ink px-8 py-3 text-sm text-paper transition-colors hover:bg-accent disabled:opacity-50"
        >
          {saving ? "保存中…" : "保存する"}
        </button>
      </div>
    </div>
  );
}
