import Image from "next/image";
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
          sizes="(min-width: 761px) 335px, (min-width: 521px) calc((100vw - 96px) * 0.625), calc((100vw - 56px) * 1.25)"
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
      <a
        className={styles.readMore}
        href={`/catalog/${car.id}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Read more
      </a>
    </article>
  );
}
