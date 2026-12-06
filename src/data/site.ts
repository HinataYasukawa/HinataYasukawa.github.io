export const site = {
  title: "やまいポートフォリオ",
  description: "静岡大学情報学部の安川陽大のポートフォリオサイトです。",
  copyrightYear: 2024,
};

export const navItems = [
  { href: "/", label: "ホーム" },
  { href: "/about/", label: "自己紹介" },
  { href: "/projects/", label: "作成プロダクト" },
] as const;

export const socialLinks = [
  { href: "https://github.com/HinataYasukawa/", label: "GitHub" },
  { href: "https://qiita.com/HinataYasukawa", label: "Qiita" },
] as const;
