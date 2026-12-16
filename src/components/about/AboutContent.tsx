import { ProfileIcon } from "@/components/about/ProfileIcon";
import { affiliations } from "@/data/profile";
import styles from "./AboutContent.module.css";

/** 自己紹介の本文（ホームの自己紹介セクションと /about/ で共用） */
export function AboutContent() {
  return (
    <div className={styles.about}>
      <ProfileIcon />
      <div>
        <p>
          安川陽大です。静岡大学情報学部情報科学科の学生です。
          好きなことはプログラミングと読書、ゲームです。将来はシステム開発の仕事に従事したいと考えております。
        </p>
        <p>個人開発や研究、仕事を通してスキルを培い、いつか自分のゲームを開発することが夢です。</p>
        <dl className={styles.affiliations}>
          {affiliations.map((item) => (
            <div key={item.label} className={styles.row}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
