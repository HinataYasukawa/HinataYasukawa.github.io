export const site = {
  title: "やまいポートフォリオ",
  description: "静岡大学情報学部の安川陽大のポートフォリオサイトです。",
  copyrightYear: 2024,
  /** ホームのヒーローに表示する名前・肩書き・ひとこと */
  name: "安川 陽大",
  role: "静岡大学 情報学部 情報科学科",
  tagline: "将来はシステム開発の仕事に従事し、いつか自分のゲームを開発することが夢です。",
};

/** ヘッダーのページリンク。追加するときは対応する src/app/<route>/page.tsx も作る */
export const navItems = [
  { href: "/", label: "ホーム" },
  { href: "/about/", label: "自己紹介" },
  { href: "/projects/", label: "作成プロダクト" },
] as const;

export const socialLinks = [
  { href: "https://github.com/HinataYasukawa/", label: "GitHub" },
  { href: "https://qiita.com/HinataYasukawa", label: "Qiita" },
] as const;
