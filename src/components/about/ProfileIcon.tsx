import Image from "next/image";
import styles from "./ProfileIcon.module.css";

export function ProfileIcon({
  className,
  sizes = "120px",
}: {
  className?: string;
  sizes?: string;
}) {
  return (
    <Image
      className={className ? `${styles.icon} ${className}` : styles.icon}
      src="/images/profile-icon.jpg"
      alt="安川陽大のプロフィールアイコン"
      width={400}
      height={400}
      sizes={sizes}
      priority
    />
  );
}
