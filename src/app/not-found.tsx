import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ページが見つかりません",
};

export default function NotFound() {
  return (
    <>
      <h2>ページが見つかりません</h2>
      <p>
        申し訳ございません。お探しのページは存在しないか、移動した可能性があります。
        <br />
        制作物は <a href="https://github.com/HinataYasukawa/">GitHub</a> にも置いてありますので、よろしければご覧ください。
      </p>
      <p>
        <Link href="/">ホームへ戻る</Link>
      </p>
    </>
  );
}
