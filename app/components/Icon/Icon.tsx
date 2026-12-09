import styles from "./Icon.module.css";

export type IconName =
  | "calendar"
  | "car"
  | "catalog-loading-spinner"
  | "check"
  | "chevron-down"
  | "divider"
  | "field-error"
  | "fuel"
  | "gear"
  | "location"
  | "metadata-divider"
  | "rentalcar-logo"
  | "road";

type IconProps = {
  name: IconName;
  width: number;
  height: number;
  className?: string;
};

export default function Icon({
  name,
  width,
  height,
  className,
}: IconProps) {
  return (
    <svg
      className={className ? `${styles.icon} ${className}` : styles.icon}
      width={width}
      height={height}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="none"
    >
      <use href={`/icons.svg#icon-${name}`} />
    </svg>
  );
}
