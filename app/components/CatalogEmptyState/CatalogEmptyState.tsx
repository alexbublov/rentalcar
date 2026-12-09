import Image from "next/image";
import styles from "./CatalogEmptyState.module.css";

export default function CatalogEmptyState({
  onReset,
}: {
  onReset: () => void;
}) {
  return (
    <section
      className={styles.emptyResults}
      aria-label="Catalog search results"
    >
      <div className={styles.emptyState}>
        <div className={styles.emptyIllustration}>
          <Image
            src="/images/no-cars-found.webp"
            alt=""
            fill
            sizes="(min-width: 600px) 414px, 100vw"
            aria-hidden="true"
          />
        </div>
        <div className={styles.emptyMessage}>
          <h2>No cars found</h2>
          <p>
            We couldn&apos;t find any cars that match your current filters. Try
            changing your search criteria or reset the filters.
          </p>
        </div>
        <button
          className={styles.resetFilters}
          type="button"
          onClick={onReset}
        >
          Reset filters
        </button>
      </div>
    </section>
  );
}
