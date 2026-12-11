import Image from "next/image";
import Link from "next/link";
import type { Car } from "../../lib/rental-api";
import Icon from "../Icon/Icon";
import styles from "./CarCard.module.css";

function formatPrice(price: number | string) {
  return Number(price).toLocaleString("en-US");
}

export default function CarCard({
  car,
  preload,
}: {
  car: Car;
  preload?: boolean;
}) {
  return (
    <article className={styles.card}>
      <div className={styles.cardImage}>
        <Image
          src={car.img}
          alt={`${car.brand} ${car.model}`}
          fill
          preload={preload}
          quality={90}
          sizes="(min-width: 1248px) 244px, (min-width: 1101px) calc(25vw - 68px), (min-width: 761px) calc(33.333vw - 69.333px), (min-width: 521px) calc(50vw - 48px), calc(100vw - 56px)"
        />
      </div>
      <div className={styles.cardContent}>
        <div className={styles.cardTitle}>
          <h2>
            {car.brand} <span>{car.model}</span>, {car.year}
          </h2>
          <p>${formatPrice(car.rentalPrice)}</p>
        </div>
        <div className={styles.metadata}>
          <span>{car.location.city}</span>
          <Icon name="metadata-divider" width={1} height={16} />
          <span>{car.location.country}</span>
          <Icon name="metadata-divider" width={1} height={16} />
          <span className={styles.company}>{car.rentalCompany}</span>
        </div>
        <div className={styles.metadata}>
          <span>{car.type}</span>
          <Icon name="metadata-divider" width={1} height={16} />
          <span>{car.mileage.toLocaleString("en-US")} km</span>
        </div>
      </div>
      <Link
        className={styles.readMore}
        href={`/catalog/${car.id}`}
      >
        Read more
      </Link>
    </article>
  );
}
