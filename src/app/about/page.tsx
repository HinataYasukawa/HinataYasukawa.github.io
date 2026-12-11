import type { Metadata } from "next";
import { ProfileIcon } from "@/components/about/ProfileIcon";
import { affiliations } from "@/data/profile";

export const metadata: Metadata = {
  title: "自己紹介",
};

export default function AboutPage() {
  return (
    <>
      <h2>自己紹介</h2>
      <ProfileIcon />
      <p>
        安川陽大です。静岡大学情報学部情報科学科の学生です。
        <br />
        好きなことはプログラミングと読書、ゲームです。将来はシステム開発の仕事に従事したいと考えております。
        <br />
        個人開発や研究、仕事を通してスキルを培い、いつか自分のゲームを開発することが夢です。
      </p>
      <ul>
        {affiliations.map((item) => (
          <li key={item.label}>
            {item.label}：{item.value}
          </li>
        ))}
      </ul>
    </>
  );
}
