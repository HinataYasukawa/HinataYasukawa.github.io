export type Project = {
  slug: string;
  title: string;
  /** 1要素 = 1段落の行 */
  description: string[];
  /** 使用技術（カード下部にタグとして表示） */
  tags?: string[];
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

export const projects: Project[] = [
  {
    slug: "qdog",
    title: "Q-dog適性検査練習アプリ",
    description: ["GoとReactを使って開発した、Q-dog適性検査の練習ができるWebアプリです。"],
    tags: ["Go", "React"],
    image: {
      src: "/images/projects/qdog.png",
      alt: "Q-dogアプリのスクリーンショット",
      width: 2158,
      height: 1165,
    },
  },
  {
    slug: "inpreai",
    title: "AIを用いたプレゼンテーション解析アプリケーション",
    description: [
      "大学２年生のころから講義の合間に作成しているアプリケーションです。",
      "バックエンド部分はほぼ完成しており、フロントエンド部分に取り掛かっています。",
    ],
    tags: ["AI"],
    image: {
      src: "/images/projects/inpreai.png",
      alt: "プレゼンテーション解析アプリの構成",
      width: 1738,
      height: 976,
    },
  },
  {
    slug: "blog",
    title: "ブログサイト",
    description: ["HTMLとCSSで作った簡易的な自分のブログです。"],
    tags: ["HTML", "CSS"],
  },
];
