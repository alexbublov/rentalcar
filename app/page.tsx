import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.hero}>
      <Image
        src="/images/home-hero.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className={styles.heroImage}
      />
      <div className={styles.heroOverlay} />
      <div className={styles.heroContent}>
        <h1>Find your perfect rental car</h1>
        <p>Reliable and budget-friendly rentals for any journey</p>
        <Link className={styles.cta} href="/catalog">
          View Catalog
        </Link>
      </div>
    </main>
  );
}
