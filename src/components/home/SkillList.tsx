import { skills } from "@/data/profile";
import styles from "./SkillList.module.css";

export function SkillList() {
  return (
    <dl className={styles.list}>
      {skills.map((skill) => (
        <div key={skill.category} className={styles.group}>
          <dt className={styles.category}>{skill.category}</dt>
          <dd className={styles.items}>
            <ul className={styles.tags}>
              {skill.items.map((item) => (
                <li key={item} className={styles.tag}>
                  {item}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
