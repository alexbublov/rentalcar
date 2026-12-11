"use client";

import {
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import type {
  CarFilterOptions,
  CarFilters as CarFiltersValues,
} from "../../lib/rental-api";
import Icon from "../Icon/Icon";
import styles from "./CarFilters.module.css";

type SelectOption = {
  label: string;
  selectedLabel?: string;
  value: string;
};

type FilterSelectProps = {
  disabled: boolean;
  label: string;
  name: "brand" | "price";
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder: string;
  value: string;
};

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

function FilterSelect({
  disabled,
  label,
  name,
  onChange,
  options,
  placeholder,
  value,
}: FilterSelectProps) {
  const id = useId();
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);
  const selectedOption = options.find((option) => option.value === value);
  const menuClass =
    name === "brand" ? styles.brandOptions : styles.priceOptions;

  function handleKeyDown(event: KeyboardEvent<HTMLDetailsElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      if (detailsRef.current) detailsRef.current.open = false;
      summaryRef.current?.focus();
    }
  }

  return (
    <div className={styles.filterField}>
      <span id={`${id}-label`}>{label}</span>
      <div className={styles.selectWrap}>
        <input type="hidden" name={name} value={value} />
        <details
          ref={detailsRef}
          className={styles.selectDetails}
          onBlur={(event) => {
            const nextTarget = event.relatedTarget;
            if (
              !(nextTarget instanceof Node) ||
              !event.currentTarget.contains(nextTarget)
            ) {
              event.currentTarget.open = false;
            }
          }}
          onKeyDown={handleKeyDown}
        >
          <summary
            ref={summaryRef}
            className={`${styles.selectControl} ${disabled ? styles.selectDisabled : ""}`}
            aria-labelledby={`${id}-label ${id}-value`}
            aria-haspopup="listbox"
            aria-controls={`${id}-options`}
            onClick={(event) => {
              if (disabled) event.preventDefault();
            }}
          >
            <span id={`${id}-value`}>
              {selectedOption?.selectedLabel ??
                selectedOption?.label ??
                placeholder}
            </span>
            <Icon
              name="chevron-down"
              width={16}
              height={16}
              className={styles.selectIcon}
            />
          </summary>
          <div
            id={`${id}-options`}
            className={`${styles.selectOptions} ${menuClass}`}
            role="listbox"
            aria-labelledby={`${id}-label`}
          >
            {options.map((option) => (
              <button
                key={option.value}
                className={styles.selectOption}
                type="button"
                role="option"
                aria-selected={option.value === value}
                onClick={() => {
                  onChange(option.value);
                  if (detailsRef.current) detailsRef.current.open = false;
                  summaryRef.current?.focus();
                }}
              >
                {option.label}
              </button>
            ))}
          </div>
        </details>
      </div>
    </div>
  );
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
  const [brand, setBrand] = useState(activeFilters.brand);
  const [price, setPrice] = useState(activeFilters.price);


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
    setBrand("");
    setPrice("");
    onClear();
  }

  return (
    <section className={styles.filterSection} aria-label="Filter cars">
      <form
        ref={formRef}
        className={styles.filters}
        onSubmit={handleSubmit}
      >
        <FilterSelect
          disabled={!filterOptions}
          label="Car brand"
          name="brand"
          onChange={setBrand}
          options={
            filterOptions?.brands.map((brand) => ({
              label: brand,
              value: brand,
            })) ?? []
          }
          placeholder="Choose a brand"
          value={brand}
        />
        <FilterSelect
          disabled={!filterOptions}
          label="Price/ 1 hour"
          name="price"
          onChange={setPrice}
          options={priceOptions.map((price) => ({
            label: String(price),
            selectedLabel: `To $${price}`,
            value: String(price),
          }))}
          placeholder="Choose a price"
          value={price}
        />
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
