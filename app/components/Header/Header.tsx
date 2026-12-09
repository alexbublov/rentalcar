"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "../Icon/Icon";
import styles from "./Header.module.css";

export default function Header() {
  const pathname = usePathname();
  const activePage =
    pathname === "/"
      ? "home"
      : pathname.startsWith("/catalog")
        ? "catalog"
        : undefined;

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link aria-label="RentalCar home" href="/" className={styles.logo}>
          <Icon name="rentalcar-logo" width={101} height={16} />
        </Link>
        <nav aria-label="Main navigation" className={styles.navigation}>
          <Link
            href="/"
            className={activePage === "home" ? styles.activeLink : undefined}
            aria-current={activePage === "home" ? "page" : undefined}
          >
            Home
          </Link>
          <Link
            href="/catalog"
            className={activePage === "catalog" ? styles.activeLink : undefined}
            aria-current={activePage === "catalog" ? "page" : undefined}
          >
            Catalog
          </Link>
        </nav>
      </div>
    </header>
  );
}
