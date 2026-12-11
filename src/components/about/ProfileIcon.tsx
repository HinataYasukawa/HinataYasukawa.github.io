import Image from "next/image";
import styles from "./ProfileIcon.module.css";

export function ProfileIcon() {
  return (
    <Image
      className={styles.icon}
      src="/images/profile-icon.jpg"
      alt="安川陽大のプロフィールアイコン"
      width={400}
      height={400}
      sizes="160px"
      priority
    />
  );
}
