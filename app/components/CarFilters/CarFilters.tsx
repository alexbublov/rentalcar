"use client";

import { useRef, type FormEvent } from "react";
import type {
  CarFilterOptions,
  CarFilters as CarFiltersValues,
} from "../../lib/rental-api";
import Icon from "../Icon/Icon";
import styles from "./CarFilters.module.css";

type CarFiltersProps = {
  activeFilters: CarFiltersValues;
  filterOptions: CarFilterOptions | undefined;
  filterOptionsError: string | null;
  onApply: (filters: CarFiltersValues) => void;
  onClear: () => void;
  priceOptions: number[];
};

function getFormValue(formData: FormData, name: keyof CarFiltersValues) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export default function CarFilters({
  activeFilters,
  filterOptions,
  filterOptionsError,
  onApply,
  onClear,
  priceOptions,
}: CarFiltersProps) {
  const formRef = useRef<HTMLFormElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    onApply({
      brand: getFormValue(formData, "brand"),
      price: getFormValue(formData, "price"),
      minMileage: getFormValue(formData, "minMileage"),
      maxMileage: getFormValue(formData, "maxMileage"),
    });
  }

  function handleClear() {
    formRef.current?.reset();
    onClear();
  }

  return (
    <section className={styles.filterSection} aria-label="Filter cars">
      <form
        ref={formRef}
        className={styles.filters}
        onSubmit={handleSubmit}
      >
        <label className={styles.filterField}>
          <span>Car brand</span>
          <div className={styles.selectWrap}>
            <select
              name="brand"
              defaultValue={activeFilters.brand}
              disabled={!filterOptions}
            >
              <option value="">Choose a brand</option>
              {filterOptions?.brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
            <Icon
              name="chevron-down"
              width={16}
              height={16}
              className={styles.selectIcon}
            />
          </div>
        </label>
        <label className={styles.filterField}>
          <span>Price/ 1 hour</span>
          <div className={styles.selectWrap}>
            <select
              name="price"
              defaultValue={activeFilters.price}
              disabled={!filterOptions}
            >
              <option value="">Choose a price</option>
              {priceOptions.map((price) => (
                <option key={price} value={price}>
                  ${price}
                </option>
              ))}
            </select>
            <Icon
              name="chevron-down"
              width={16}
              height={16}
              className={styles.selectIcon}
            />
          </div>
        </label>
        <div
          className={styles.filterField}
          role="group"
          aria-label="Car mileage / km"
        >
          <span>Car mileage / km</span>
          <div className={styles.mileageInputs}>
            <label>
              <span className={styles.visuallyHidden}>Minimum mileage</span>
              <input
                name="minMileage"
                type="number"
                min="0"
                step="1"
                placeholder="From"
                defaultValue={activeFilters.minMileage}
              />
            </label>
            <label>
              <span className={styles.visuallyHidden}>Maximum mileage</span>
              <input
                name="maxMileage"
                type="number"
                min="0"
                step="1"
                placeholder="To"
                defaultValue={activeFilters.maxMileage}
              />
            </label>
          </div>
        </div>
        <button className={styles.searchButton} type="submit">
          Search
        </button>
      </form>
      <button
        className={styles.clearButton}
        type="button"
        onClick={handleClear}
      >
        Clear filters
      </button>
      {filterOptionsError && (
        <p className={styles.error} role="alert">
          {filterOptionsError}
        </p>
      )}
    </section>
  );
}
