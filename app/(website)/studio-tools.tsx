import styles from "./studio-sections.module.css";

const tools = ["Next.js", "React", "Shopify", "TypeScript", "Node.js", "PostgreSQL"];

export function StudioTools() {
  return (
    <section className={`${styles.section} ${styles.tools}`} aria-label="Tools we build with">
      <p>Tools we build with</p>
      <ul className={styles.toolsTrack}>{tools.map((name) => <li key={name}>{name}</li>)}</ul>
    </section>
  );
}
