export interface Artist {
  /** URL スラッグに使う一意の ID（半角英数とハイフン推奨） */
  id: string;
  /** 表示名 */
  name: string;
  /** 学校名 */
  school: string;
  /** 学部・学科 */
  department: string;
  /** 学年 */
  year: string;
  /** 使用画材 */
  medium: string;
  /** 自己紹介文 */
  bio: string;
  /** Suzuri ショップの URL */
  suzuriUrl: string;
  /** 作品画像 URL の配列 */
  works: string[];
  /** 一覧表示用サムネイル画像 URL */
  thumbnail: string;
  /** 表示順（昇順） */
  order: number;
}
