import type { Metadata } from "next";
import { Fragment } from "react";
import { skills } from "@/data/profile";
import { socialLinks } from "@/data/site";

export const metadata: Metadata = {
  title: "ホーム",
};

export default function HomePage() {
  return (
    <>
      <h2>ようこそ！</h2>
      <p>
        静岡大学情報学部三年の安川陽大です。本ページは私のポートフォリオとして作成しました。
        <br />
        よろしくお願いいたします。
      </p>

      <h2>スキルセット</h2>
      <ul>
        {skills.map((skill) => (
          <li key={skill.category}>
            {skill.category}：{skill.items.join(", ")}
          </li>
        ))}
      </ul>

      <h2>最近の活動</h2>
      <p>
        現在、Q-dog適性テストアプリを開発。
        <br />
        GoとReactを使用し、バックエンドとフロントエンドの連携を学んでいます。
      </p>

      <h2>連絡先・SNS</h2>
      <p>
        {socialLinks.map((link, i) => (
          <Fragment key={link.href}>
            {i > 0 && " | "}
            <a href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          </Fragment>
        ))}
      </p>
    </>
  );
}
