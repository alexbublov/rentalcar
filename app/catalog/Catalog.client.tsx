'use client';

import { useCarCatalog } from '../hooks/useCarCatalog';
import CarCard from '../components/CarCard/CarCard';
import CarFilters from '../components/CarFilters/CarFilters';
import CatalogEmptyState from '../components/CatalogEmptyState/CatalogEmptyState';
import LoadingOverlay from '../components/LoadingOverlay/LoadingOverlay';
import type { CarFilters as CarFiltersType } from '../lib/rental-api';
import styles from './Catalog.module.css';

export default function CatalogClient({
  initialFilters,
}: {
  initialFilters: CarFiltersType;
}) {
  const catalog = useCarCatalog(initialFilters);
  const isLoadingResults =
    catalog.carsQuery.isPending ||
    (catalog.carsQuery.isFetching &&
      !catalog.carsQuery.isFetchingNextPage &&
      !catalog.carsQuery.isError);

  return (
    <main className={styles.page} aria-busy={isLoadingResults}>
      <CarFilters
        activeFilters={catalog.activeFilters}
        filterOptions={catalog.filterOptions.data}
        filterOptionsError={
          catalog.filterOptions.isError
            ? catalog.filterOptions.error.message
            : null
        }
        onApply={catalog.applyFilters}
        onClear={catalog.clearFilters}
        priceOptions={catalog.priceOptions}
      />

      {catalog.carsQuery.isError && !catalog.carsQuery.data ? (
        <section className={styles.results} aria-label="Available cars">
          <p className={styles.error} role="alert">
            {catalog.carsQuery.error.message}
          </p>
        </section>
      ) : catalog.cars.length === 0 && !isLoadingResults ? (
        <CatalogEmptyState onReset={catalog.clearFilters} />
      ) : (
        <section className={styles.results} aria-label="Available cars">
          {catalog.cars.length > 0 && (
            <div className={styles.grid}>
              {catalog.cars.map((car, index) => (
                <CarCard key={car.id} car={car} priority={index === 0} />
              ))}
            </div>
          )}
          {!catalog.carsQuery.isPlaceholderData &&
            catalog.carsQuery.hasNextPage && (
              <button
                className={styles.loadMore}
                type="button"
                onClick={() =>
                  void catalog.carsQuery.fetchNextPage({
                    cancelRefetch: false,
                  })
                }
                disabled={catalog.carsQuery.isFetching}
              >
                {catalog.carsQuery.isFetchingNextPage
                  ? 'Loading...'
                  : 'Load more'}
              </button>
            )}
          {catalog.carsQuery.isFetchNextPageError && (
            <p className={styles.error} role="alert">
              {catalog.carsQuery.error.message}
            </p>
          )}
        </section>
      )}
      {isLoadingResults && <LoadingOverlay />}
    </main>
  );
}
