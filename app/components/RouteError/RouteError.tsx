"use client";

import styles from "./RouteError.module.css";

type RouteErrorProps = {
  error: unknown;
  retry: () => void;
  title: string;
};

export default function RouteError({
  error,
  retry,
  title,
}: RouteErrorProps) {
  const message =
    error instanceof Error ? error.message : "An unexpected error occurred.";

  return (
    <main className={styles.main}>
      <section className={styles.card} role="alert">
        <h1>{title}</h1>
        <p>{message}</p>
        <button type="button" onClick={retry}>
          Try again
        </button>
      </section>
    </main>
  );
}
