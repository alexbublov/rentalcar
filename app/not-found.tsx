import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.main}>
      <section className={styles.message}>
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist.</p>
        <Link href="/catalog">Browse cars</Link>
      </section>
    </main>
  );
}