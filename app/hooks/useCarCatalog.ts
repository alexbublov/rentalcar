"use client";

import {
  keepPreviousData,
  useInfiniteQuery,
  useQuery,
} from "@tanstack/react-query";
import { useState } from "react";
import {
  getCarFilterOptions,
  getCars,
  type CarFilters,
} from "../lib/rental-api";

export function useCarCatalog(initialFilters: CarFilters) {
  const [activeFilters, setActiveFilters] =
    useState<CarFilters>(initialFilters);

  const filterOptions = useQuery({
    queryKey: ["car-filter-options"],
    queryFn: getCarFilterOptions,
    staleTime: 5 * 60_000,
  });
  const carsQuery = useInfiniteQuery({
    queryKey: ["cars", activeFilters],
    queryFn: ({ pageParam }) => getCars(activeFilters, pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
    staleTime: 30_000,
    placeholderData: keepPreviousData,
  });
  const cars = carsQuery.data?.pages.flatMap((page) => page.cars) ?? [];
  const priceRange = filterOptions.data?.price;
  const priceOptions: number[] = [];

  if (priceRange) {
    for (
      let price = Math.ceil(priceRange.min / 10) * 10;
      price <= priceRange.max;
      price += 10
    ) {
      priceOptions.push(price);
    }
  }

  function applyFilters(filters: CarFilters) {
    setActiveFilters(filters);
  }

  function clearFilters() {
    setActiveFilters(initialFilters);
  }

  return {
    activeFilters,
    applyFilters,
    cars,
    carsQuery,
    clearFilters,
    filterOptions,
    priceOptions,
  };
}
