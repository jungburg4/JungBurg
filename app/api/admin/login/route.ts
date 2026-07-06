import { NextRequest, NextResponse } from "next/server";
import { COOKIE, token } from "@/lib/auth";

/** ログイン：パスワードを検証してクッキーを発行する。 */
export async function POST(req: NextRequest) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) {
    return NextResponse.json(
      { error: "サーバーに ADMIN_PASSWORD が設定されていません。" },
      { status: 500 },
    );
  }

  let body: { password?: string } = {};
  try {
    body = await req.json();
  } catch {
    // 空ボディなどは下でパスワード不一致として扱う
  }

  if (!body.password || body.password !== password) {
    return NextResponse.json({ error: "パスワードが違います。" }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, token(password), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 時間
  });
  return res;
}

/** ログアウト：クッキーを破棄する。 */
export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
  return res;
}
