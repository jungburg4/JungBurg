import { cookies } from "next/headers";
import { createHash } from "crypto";

export const COOKIE = "jb_admin";

/** クッキーに保存するトークン（パスワードそのものは保存しない）。 */
export function token(password: string): string {
  return createHash("sha256").update(password).digest("hex");
}

/** 現在のリクエストが管理者として認証済みかどうか。 */
export async function isAuthed(): Promise<boolean> {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return false;
  const store = await cookies();
  return store.get(COOKIE)?.value === token(password);
}
