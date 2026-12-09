import type { Car } from "../../lib/rental-api";
import Icon, { type IconName } from "../Icon/Icon";
import styles from "./CarDetailsInfo.module.css";

function DetailList({
  title,
  items,
  icon,
}: {
  title: string;
  items: string[];
  icon?: IconName;
}) {
  return (
    <section className={styles.detailSection}>
      <h3>{title}</h3>
      <ul className={styles.detailList}>
        {items.map((item) => (
          <li key={item}>
            {icon && (
              <Icon name={icon} width={16} height={16} />
            )}
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Specification({
  icon,
  label,
  value,
  iconHeight = 16,
}: {
  icon: IconName;
  label: string;
  value: string | number;
  iconHeight?: number;
}) {
  return (
    <li>
      <Icon name={icon} width={16} height={iconHeight} />
      <span>
        {label}: {value}
      </span>
    </li>
  );
}

export default function CarDetailsInfo({ car }: { car: Car }) {
  const specifications: {
    icon: IconName;
    label: string;
    value: string | number;
    iconHeight?: number;
  }[] = [
    {
      icon: "calendar",
      label: "Year",
      value: car.year,
    },
    {
      icon: "car",
      label: "Type",
      value: car.type,
      iconHeight: 12,
    },
    {
      icon: "fuel",
      label: "Fuel Consumption",
      value: car.fuelConsumption,
    },
    {
      icon: "gear",
      label: "Engine",
      value: car.engine,
    },
    {
      icon: "road",
      label: "Mileage",
      value: `${car.mileage.toLocaleString("en-US")} km`,
    },
  ];

  return (
    <article className={styles.information}>
      <div className={styles.overview}>
        <div className={styles.heading}>
          <h1>
            {car.brand} {car.model}, {car.year}
          </h1>
          {car.stockNumber !== undefined && (
            <span>Article: {car.stockNumber}</span>
          )}
        </div>
        <p className={styles.location}>
          <Icon name="location" width={12} height={15} />
          {car.location.city}, {car.location.country}
        </p>
        <p className={styles.price}>
          ${Number(car.rentalPrice).toLocaleString("en-US")}
        </p>
        <p className={styles.description}>{car.description}</p>
      </div>

      <div className={styles.details}>
        <DetailList
          title="Rental Conditions:"
          items={car.rentalConditions}
          icon="check"
        />
        <Icon
          name="divider"
          width={480}
          height={1}
          className={styles.divider}
        />
        <section className={styles.detailSection}>
          <h3>Car Specifications:</h3>
          <ul className={styles.detailList}>
            {specifications.map((specification) => (
              <Specification key={specification.label} {...specification} />
            ))}
          </ul>
        </section>
        <Icon
          name="divider"
          width={480}
          height={1}
          className={styles.divider}
        />
        <DetailList
          title="Features"
          items={car.features}
          icon="check"
        />
      </div>
    </article>
  );
}
